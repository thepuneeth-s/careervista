export function UploadZone() {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Multi-PDF resume upload</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Add candidate resumes in one batch. FitRank compares each profile against the same role requirements.
      </p>
      <div className="mt-6 rounded-3xl border border-dashed border-white/15 bg-white/5 p-6 text-sm text-slate-300">
        <p className="font-medium text-slate-100">Drag and drop resume PDFs here</p>
        <p className="mt-2 text-slate-400">Accepted format: PDF | Recommended: 1-2 pages per resume</p>
        <ul className="mt-4 space-y-2 text-slate-300">
          <li>- Bulk upload support for recruiter workflows</li>
          <li>- Consistent scoring against one job description</li>
          <li>- Designed for ranked shortlist decisions</li>
        </ul>
      </div>
    </section>
  );
}