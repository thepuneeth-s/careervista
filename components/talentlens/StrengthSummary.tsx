type StrengthSummaryProps = {
  summary?: string;
};

export function StrengthSummary({
  summary =
    "Your resume demonstrates strong frontend delivery and cross-team communication. The profile is competitive for mid-level product engineering roles once testing and system architecture examples are made more explicit.",
}: StrengthSummaryProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
      <h2 className="text-base font-semibold text-white">Strength summary</h2>
      <p className="mt-2 leading-6 text-slate-300">{summary}</p>
    </section>
  );
}