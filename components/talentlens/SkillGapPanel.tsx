type SkillGapPanelProps = {
  missingSkills?: string[];
};

export function SkillGapPanel({ missingSkills = ["Automated testing", "System design", "Cloud deployment"] }: SkillGapPanelProps) {

  return (
    <section className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
      <h2 className="text-base font-semibold text-red-50">Skill gaps</h2>
      <p className="mt-1 text-sm text-red-100">High-priority gaps likely to reduce resume shortlisting probability.</p>
      {missingSkills.length === 0 ? (
        <p className="mt-3 text-sm text-red-100">Run analysis to identify role-critical skill gaps.</p>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {missingSkills.map((skill) => (
            <span key={skill} className="rounded-full border border-red-400/40 bg-red-500/20 px-3 py-1 text-xs text-red-50">
              {skill}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}