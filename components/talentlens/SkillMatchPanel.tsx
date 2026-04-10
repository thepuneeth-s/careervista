type SkillMatchPanelProps = {
  matchedSkills?: string[];
};

export function SkillMatchPanel({ matchedSkills = ["React", "TypeScript", "API integration", "Stakeholder communication"] }: SkillMatchPanelProps) {

  return (
    <section className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
      <h2 className="text-base font-semibold text-emerald-50">Skill matches</h2>
      <p className="mt-1 text-sm text-emerald-100">Capabilities already aligned with the target role.</p>
      {matchedSkills.length === 0 ? (
        <p className="mt-3 text-sm text-emerald-100">Run analysis to generate matched skills.</p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {matchedSkills.map((skill) => (
            <span key={skill} className="rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-xs text-emerald-50">
              {skill}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}