type KeywordSuggestionsProps = {
  keywords?: string[];
};

export function KeywordSuggestions({ keywords = ["A/B testing", "SQL optimization", "Cross-functional leadership", "Data storytelling"] }: KeywordSuggestionsProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Keyword suggestions</h2>
      <p className="mt-2 text-sm text-slate-300">Add these terms to improve alignment with common role-screening filters.</p>
      {keywords.length === 0 ? (
        <p className="mt-4 text-sm text-slate-300">Run analysis to generate targeted keyword suggestions.</p>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          {keywords.map((keyword) => (
            <span key={keyword} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200">
              {keyword}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}