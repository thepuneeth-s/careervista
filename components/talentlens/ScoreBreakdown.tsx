type ScoreBreakdownProps = {
  sections?: Array<{ label: string; score: number }>;
};

export function ScoreBreakdown({ sections = [] }: ScoreBreakdownProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Score breakdown</h2>
      {sections.length === 0 ? (
        <p className="mt-4 text-sm text-slate-300">Run TalentLens analysis to view your category scores.</p>
      ) : (
        <div className="mt-4 space-y-3">
          {sections.map((item) => (
            <div key={item.label}>
              <div className="mb-1 flex items-center justify-between text-xs text-slate-300">
                <span>{item.label}</span>
                <span>{item.score}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" style={{ width: `${item.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}