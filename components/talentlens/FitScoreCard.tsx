import { ScoreBar } from "@/components/fitrank/ScoreBar";

type FitScoreCardProps = {
  score?: number;
};

export function FitScoreCard({ score = 0 }: FitScoreCardProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Overall fit</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Snapshot score showing how closely your resume aligns with the selected job requirements.
      </p>
      <div className="mt-6">
        <ScoreBar score={score} />
      </div>
    </section>
  );
}