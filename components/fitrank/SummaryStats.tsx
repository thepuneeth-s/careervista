type SummaryStatsProps = {
  resumes?: number;
  topMatch?: number;
  medianScore?: number;
};

export function SummaryStats({ resumes = 0, topMatch = 0, medianScore = 0 }: SummaryStatsProps) {
  const stats = [
    ["Resumes", String(resumes)],
    ["Top match", `${topMatch}%`],
    ["Median score", `${medianScore}%`],
  ];

  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">FitRank summary</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">Fast overview for recruiter screening before deep candidate review.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}