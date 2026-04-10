type ImprovementTipsProps = {
  tips?: string[];
};

export function ImprovementTips({
  tips = [
    "Quantify impact in your most recent two roles with measurable outcomes.",
    "Add role-specific keywords in the summary and skills sections.",
    "Reorder project bullets so the target stack appears in the first screen.",
  ],
}: ImprovementTipsProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Improvement plan</h2>
      {tips.length === 0 ? (
        <p className="mt-4 text-sm text-slate-300">Run analysis to receive prioritized resume improvements.</p>
      ) : (
        <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
          {tips.map((tip) => (
            <li key={tip}>- {tip}</li>
          ))}
        </ul>
      )}
    </section>
  );
}