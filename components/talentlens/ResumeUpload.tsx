type ResumeUploadProps = {
  file?: File | null;
  onFileChange?: (file: File | null) => void;
};

export function ResumeUpload({ file = null, onFileChange }: ResumeUploadProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Upload your resume</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        TalentLens evaluates one resume at a time to give focused guidance for your target role.
      </p>
      <div className="mt-6 rounded-3xl border border-dashed border-white/15 bg-white/5 p-6 text-sm text-slate-300">
        <label className="inline-flex cursor-pointer items-center rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-400">
          Select resume PDF
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(event) => {
              const nextFile = event.target.files?.[0] ?? null;
              onFileChange?.(nextFile);
            }}
          />
        </label>
        <p className="mt-3 text-slate-400">Accepted format: PDF | Best results with complete experience and skills sections</p>
        {file ? (
          <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-3 text-slate-200">{file.name}</div>
        ) : null}
        <ul className="mt-4 space-y-2 text-slate-300">
          <li>- Instant fit estimate vs your job target</li>
          <li>- Skill strengths and missing requirements</li>
          <li>- Actionable rewrite suggestions</li>
        </ul>
      </div>
    </section>
  );
}