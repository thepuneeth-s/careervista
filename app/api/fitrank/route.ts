import { NextResponse } from "next/server";
import { generateGeminiJson } from "@/lib/gemini";
import { parsePdfBuffer } from "@/lib/pdf-parser";
import { cosineSimilarity } from "@/lib/scorer";
import { clamp } from "@/lib/utils";

type ParsedCandidate = {
  id: string;
  name: string;
  text: string;
  score: number;
};

type GeminiFitRankResponse = {
  candidates?: Array<{
    id?: string;
    matchSkills?: string[];
    gapSkills?: string[];
  }>;
};

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "that",
  "this",
  "have",
  "has",
  "are",
  "was",
  "were",
  "you",
  "your",
  "our",
  "but",
  "job",
  "role",
  "team",
  "work",
  "years",
  "year",
  "will",
  "can",
  "all",
  "any",
  "not",
  "one",
  "two",
  "use",
  "using",
  "required",
  "requirements",
  "experience",
]);

function fileNameToCandidateName(fileName: string) {
  return fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/[._-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim() || "Candidate";
}

function formatSkill(skill: string) {
  const normalized = skill.trim();
  if (!normalized) return "";

  const upperMap: Record<string, string> = {
    ai: "AI",
    ml: "ML",
    nlp: "NLP",
    sql: "SQL",
    nosql: "NoSQL",
    aws: "AWS",
    gcp: "GCP",
    api: "API",
    apis: "APIs",
    ui: "UI",
    ux: "UX",
  };

  const lowered = normalized.toLowerCase();
  if (upperMap[lowered]) return upperMap[lowered];

  return lowered
    .split(/\s+/)
    .map((word) => (word.length <= 2 ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(" ");
}

function sanitizeSkills(skills: unknown, fallback: string[]) {
  if (!Array.isArray(skills)) return fallback;

  const cleaned = skills
    .map((entry) => (typeof entry === "string" ? formatSkill(entry) : ""))
    .filter(Boolean)
    .slice(0, 5);

  return cleaned.length ? cleaned : fallback;
}

function extractKeywords(text: string, limit = 12) {
  const counts = new Map<string, number>();
  const tokens = text.toLowerCase().match(/[a-z0-9+#.]{3,}/g) ?? [];

  for (const token of tokens) {
    if (STOP_WORDS.has(token)) continue;
    counts.set(token, (counts.get(token) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([token]) => formatSkill(token));
}

function buildDistribution(scores: number[]) {
  const buckets = [
    { range: "90-100", min: 90, max: 100, count: 0 },
    { range: "80-89", min: 80, max: 89, count: 0 },
    { range: "70-79", min: 70, max: 79, count: 0 },
    { range: "60-69", min: 60, max: 69, count: 0 },
    { range: "<60", min: 0, max: 59, count: 0 },
  ];

  for (const score of scores) {
    const bucket = buckets.find((entry) => score >= entry.min && score <= entry.max);
    if (bucket) bucket.count += 1;
  }

  return buckets.map(({ range, count }) => ({ range, count }));
}

function median(values: number[]) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Math.round((sorted[middle - 1] + sorted[middle]) / 2);
  }
  return sorted[middle];
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const jobDescription = String(formData.get("jobDescription") ?? "").trim();
    const resumeFiles = formData.getAll("resumes").filter((value): value is File => value instanceof File);

    if (!jobDescription) {
      return NextResponse.json({ message: "Job description is required." }, { status: 400 });
    }

    if (!resumeFiles.length) {
      return NextResponse.json({ message: "Upload at least one resume PDF." }, { status: 400 });
    }

    const parsedCandidates: ParsedCandidate[] = await Promise.all(
      resumeFiles.map(async (file, index) => {
        const buffer = await file.arrayBuffer();
        const text = (await parsePdfBuffer(buffer)).replace(/\s+/g, " ").trim();

        if (!text) {
          throw new Error(`Unable to extract text from ${file.name}.`);
        }

        const score = clamp(Math.round(cosineSimilarity(text, jobDescription) * 100), 0, 100);

        return {
          id: `candidate-${index + 1}`,
          name: fileNameToCandidateName(file.name),
          text,
          score,
        };
      }),
    );

    const ranked = [...parsedCandidates].sort((a, b) => b.score - a.score);

    const geminiPrompt = `
You are an ATS resume analyst.
Given a job description and candidate resume excerpts, return ONLY valid JSON.

JSON shape:
{
  "candidates": [
    {
      "id": "candidate-1",
      "matchSkills": ["..."],
      "gapSkills": ["..."]
    }
  ]
}

Rules:
- Use only the provided candidate IDs.
- Keep each skills array between 3 and 5 short items.
- Focus on technical and role-relevant skills.

Job description:
${jobDescription.slice(0, 5000)}

Candidates:
${JSON.stringify(
      ranked.map((candidate) => ({
        id: candidate.id,
        name: candidate.name,
        resumeExcerpt: candidate.text.slice(0, 2500),
      })),
      null,
      2,
    )}
`.trim();

    const geminiSkillsById = new Map<string, { matchSkills: string[]; gapSkills: string[] }>();

    try {
      const geminiResponse = await generateGeminiJson<GeminiFitRankResponse>({
        prompt: geminiPrompt,
        temperature: 0.15,
      });

      for (const candidate of geminiResponse.candidates ?? []) {
        if (!candidate.id) continue;
        geminiSkillsById.set(candidate.id, {
          matchSkills: sanitizeSkills(candidate.matchSkills, []),
          gapSkills: sanitizeSkills(candidate.gapSkills, []),
        });
      }
    } catch {
      // Fall back to local keyword-based matching if Gemini fails.
    }

    const jobKeywords = extractKeywords(jobDescription, 20);
    const jobKeywordSet = new Set(jobKeywords.map((item) => item.toLowerCase()));

    const candidates = ranked.map((candidate) => {
      const localResumeKeywords = extractKeywords(candidate.text, 20);
      const localMatches = localResumeKeywords.filter((keyword) => jobKeywordSet.has(keyword.toLowerCase())).slice(0, 5);
      const localGaps = jobKeywords.filter((keyword) => !localResumeKeywords.includes(keyword)).slice(0, 5);

      const gemini = geminiSkillsById.get(candidate.id);

      return {
        id: candidate.id,
        name: candidate.name,
        score: candidate.score,
        matchSkills: sanitizeSkills(gemini?.matchSkills, localMatches.length ? localMatches : ["Relevant role skills"]),
        gapSkills: sanitizeSkills(gemini?.gapSkills, localGaps.length ? localGaps : ["Role-specific depth"]),
      };
    });

    const scores = candidates.map((candidate) => candidate.score);

    const summary = {
      resumes: candidates.length,
      topMatch: scores.length ? Math.max(...scores) : 0,
      medianScore: median(scores),
    };

    const distribution = buildDistribution(scores);
    const csvRows = candidates.map((candidate, index) => ({
      rank: index + 1,
      candidate: candidate.name,
      score: candidate.score,
      matchSkills: candidate.matchSkills.join(" | "),
      gapSkills: candidate.gapSkills.join(" | "),
    }));

    return NextResponse.json({ candidates, summary, distribution, csvRows });
  } catch (error) {
    const message = error instanceof Error ? error.message : "FitRank analysis failed.";
    const status = message.includes("Content-Type") ? 400 : 500;
    return NextResponse.json({ message }, { status });
  }
}