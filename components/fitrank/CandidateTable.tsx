import { ScoreBar } from "@/components/fitrank/ScoreBar";
import { SkillTags } from "@/components/fitrank/SkillTags";
import type { CandidateScore } from "@/types/fitrank";

const DEFAULT_CANDIDATES: CandidateScore[] = [
  {
    id: "c1",
    name: "Applicant 1042",
    score: 92,
    matchSkills: ["React", "TypeScript", "Next.js", "REST APIs"],
    gapSkills: ["Cypress"],
  },
  {
    id: "c2",
    name: "Applicant 8829",
    score: 88,
    matchSkills: ["React", "Tailwind", "Accessibility"],
    gapSkills: ["Next.js", "Performance Tuning"],
  },
  {
    id: "c3",
    name: "Applicant 3951",
    score: 81,
    matchSkills: ["TypeScript", "Testing", "Design Systems"],
    gapSkills: ["GraphQL"],
  },
];

type CandidateTableProps = {
  candidates?: CandidateScore[];
};

export function CandidateTable({ candidates = DEFAULT_CANDIDATES }: CandidateTableProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Ranked candidates</h2>
      <p className="mt-2 text-sm text-slate-300">Sorted by cosine-similarity relevance score against the active role description.</p>

      {candidates.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
          Upload resumes and run analysis to see ranked candidates.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {candidates.map((candidate, index) => (
          <article key={candidate.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Rank {index + 1}</p>
                <h3 className="mt-1 text-base font-semibold text-white">{candidate.name}</h3>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-300">
                {candidate.score}%
              </span>
            </div>

            <div className="mt-4">
              <ScoreBar score={candidate.score} />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-400">Skill matches</p>
                <SkillTags skills={candidate.matchSkills} />
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.16em] text-slate-400">Skill gaps</p>
                <SkillTags skills={candidate.gapSkills} />
              </div>
            </div>
          </article>
          ))}
        </div>
      )}
    </section>
  );
}