import { NextResponse } from "next/server";
import { generateGeminiJson } from "@/lib/gemini";
import { parsePdfBuffer } from "@/lib/pdf-parser";
import { cosineSimilarity } from "@/lib/scorer";
import { clamp } from "@/lib/utils";

type GeminiTalentLensResponse = {
  overallScore?: number;
  strengthSummary?: string;
  scoreBreakdown?: Array<{ label?: string; score?: number }>;
  skillMatches?: string[];
  skillGaps?: string[];
  keywordSuggestions?: string[];
  improvementTips?: string[];
};

function sanitizeStrings(value: unknown, fallback: string[], limit = 6) {
  if (!Array.isArray(value)) return fallback;
  const cleaned = value
    .map((entry) => (typeof entry === "string" ? entry.trim() : ""))
    .filter(Boolean)
    .slice(0, limit);

  return cleaned.length ? cleaned : fallback;
}

function buildDefaultBreakdown(score: number) {
  const skillMatch = clamp(Math.round(score + 6), 0, 100);
  const experience = clamp(Math.round(score + 2), 0, 100);
  const keywords = clamp(Math.round(score - 4), 0, 100);
  const clarity = clamp(Math.round(score - 8), 0, 100);

  return [
    { label: "Skills match", score: skillMatch },
    { label: "Experience relevance", score: experience },
    { label: "Keyword coverage", score: keywords },
    { label: "Impact clarity", score: clarity },
  ];
}

function sanitizeBreakdown(value: unknown, fallback: Array<{ label: string; score: number }>) {
  if (!Array.isArray(value)) return fallback;

  const cleaned = value
    .map((entry) => {
      const record = entry as { label?: unknown; score?: unknown };
      if (typeof record.label !== "string" || typeof record.score !== "number") return null;

      return {
        label: record.label,
        score: clamp(Math.round(record.score), 0, 100),
      };
    })
    .filter((entry): entry is { label: string; score: number } => Boolean(entry))
    .slice(0, 4);

  return cleaned.length ? cleaned : fallback;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const jobDescription = String(formData.get("jobDescription") ?? "").trim();
    const resume = formData.get("resume");

    if (!jobDescription) {
      return NextResponse.json({ message: "Target job description is required." }, { status: 400 });
    }

    if (!(resume instanceof File)) {
      return NextResponse.json({ message: "Resume PDF is required." }, { status: 400 });
    }

    const buffer = await resume.arrayBuffer();
    const resumeText = (await parsePdfBuffer(buffer)).replace(/\s+/g, " ").trim();

    if (!resumeText) {
      return NextResponse.json({ message: "Unable to extract text from the uploaded resume." }, { status: 400 });
    }

    const localScore = clamp(Math.round(cosineSimilarity(resumeText, jobDescription) * 100), 0, 100);

    const geminiPrompt = `
You are an expert resume coach and ATS analyst.
Return ONLY valid JSON in this exact shape:
{
  "overallScore": 0,
  "strengthSummary": "",
  "scoreBreakdown": [
    { "label": "Skills match", "score": 0 },
    { "label": "Experience relevance", "score": 0 },
    { "label": "Keyword coverage", "score": 0 },
    { "label": "Impact clarity", "score": 0 }
  ],
  "skillMatches": [""],
  "skillGaps": [""],
  "keywordSuggestions": [""],
  "improvementTips": [""]
}

Rules:
- Keep score fields in 0-100.
- Keep arrays concise and practical.
- Improvement tips should be actionable bullet-style sentences.

Job description:
${jobDescription.slice(0, 6000)}

Resume text:
${resumeText.slice(0, 9000)}
`.trim();

    let gemini: GeminiTalentLensResponse | null = null;

    try {
      gemini = await generateGeminiJson<GeminiTalentLensResponse>({
        prompt: geminiPrompt,
        temperature: 0.2,
      });
    } catch {
      // Fall back to deterministic scoring and baseline guidance if Gemini fails.
    }

    const overallScore = clamp(Math.round(gemini?.overallScore ?? localScore), 0, 100);
    const scoreBreakdown = sanitizeBreakdown(gemini?.scoreBreakdown, buildDefaultBreakdown(overallScore));

    const skillMatches = sanitizeStrings(gemini?.skillMatches, ["Role-relevant technical foundation", "Transferable project experience"], 6);
    const skillGaps = sanitizeStrings(gemini?.skillGaps, ["Role-specific tooling depth", "Clear impact metrics"], 6);
    const keywordSuggestions = sanitizeStrings(
      gemini?.keywordSuggestions,
      ["Cross-functional collaboration", "Performance optimization", "Stakeholder communication"],
      8,
    );
    const improvementTips = sanitizeStrings(
      gemini?.improvementTips,
      [
        "Add quantified outcomes for recent projects.",
        "Align your summary keywords with the target role.",
        "Move the most relevant technical achievements to the first half of the resume.",
      ],
      8,
    );

    const strengthSummary =
      typeof gemini?.strengthSummary === "string" && gemini.strengthSummary.trim()
        ? gemini.strengthSummary.trim()
        : "Your resume shows a solid foundation, and targeted refinements can improve alignment with this role's required outcomes and skills.";

    return NextResponse.json({
      overallScore,
      scoreBreakdown,
      skillMatches,
      skillGaps,
      keywordSuggestions,
      improvementTips,
      strengthSummary,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "TalentLens analysis failed.";
    const status = message.includes("Content-Type") ? 400 : 500;
    return NextResponse.json({ message }, { status });
  }
}