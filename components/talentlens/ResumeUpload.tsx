export function ResumeUpload() {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Upload your resume</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        TalentLens evaluates one resume at a time to give focused guidance for your target role.
      </p>
      <div className="mt-6 rounded-3xl border border-dashed border-white/15 bg-white/5 p-6 text-sm text-slate-300">
        <p className="font-medium text-slate-100">Drag and drop a resume PDF</p>
        <p className="mt-2 text-slate-400">Accepted format: PDF | Best results with complete experience and skills sections</p>
        <ul className="mt-4 space-y-2 text-slate-300">
          <li>- Instant fit estimate vs your job target</li>
          <li>- Skill strengths and missing requirements</li>
          <li>- Actionable rewrite suggestions</li>
        </ul>
      </div>
    </section>
  );
}