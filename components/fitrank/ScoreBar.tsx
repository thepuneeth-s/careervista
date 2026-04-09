type ScoreBarProps = {
  score: number;
};

export function ScoreBar({ score }: ScoreBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
        <span>Match score</span>
        <span>{score}%</span>
      </div>
      <div className="h-3 rounded-full bg-white/10">
        <div className="h-3 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}