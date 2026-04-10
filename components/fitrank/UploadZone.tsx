type UploadZoneProps = {
  files?: File[];
  onFilesChange?: (files: File[]) => void;
};

export function UploadZone({ files = [], onFilesChange }: UploadZoneProps) {
  const selectedNames = files.map((file) => file.name);

  function buildFileKey(file: File) {
    return `${file.name}::${file.size}::${file.lastModified}`;
  }

  function mergeFiles(existing: File[], incoming: File[]) {
    const byKey = new Map<string, File>();

    for (const file of existing) {
      byKey.set(buildFileKey(file), file);
    }

    for (const file of incoming) {
      byKey.set(buildFileKey(file), file);
    }

    return [...byKey.values()];
  }

  function handleInputFiles(nextFiles: File[]) {
    const merged = mergeFiles(files, nextFiles.filter((file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")));
    onFilesChange?.(merged);
  }

  function removeFile(target: File) {
    const targetKey = buildFileKey(target);
    const remaining = files.filter((file) => buildFileKey(file) !== targetKey);
    onFilesChange?.(remaining);
  }

  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Multi-PDF resume upload</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Add candidate resumes in one batch. FitRank compares each profile against the same role requirements.
      </p>
      <div className="mt-6 rounded-3xl border border-dashed border-white/15 bg-white/5 p-6 text-sm text-slate-300">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center rounded-full bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400">
            {files.length > 0 ? "Add more resume PDFs" : "Select resume PDFs"}
            <input
              type="file"
              accept="application/pdf"
              multiple
              className="hidden"
              onChange={(event) => {
                const nextFiles = Array.from(event.target.files ?? []);
                handleInputFiles(nextFiles);
                event.currentTarget.value = "";
              }}
            />
          </label>
          {files.length > 0 ? (
            <button
              type="button"
              onClick={() => onFilesChange?.([])}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-white/10"
            >
              Clear all
            </button>
          ) : null}
        </div>
        <p className="mt-3 text-slate-400">Accepted format: PDF | Recommended: 1-2 pages per resume</p>
        {selectedNames.length > 0 ? (
          <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-3">
            <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Selected files ({selectedNames.length})</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-200">
              {files.map((file) => (
                <li key={buildFileKey(file)} className="flex items-center justify-between gap-3">
                  <span className="truncate">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(file)}
                    className="rounded-full border border-white/20 px-2 py-0.5 text-xs text-slate-200 transition hover:bg-white/10"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <ul className="mt-4 space-y-2 text-slate-300">
          <li>- Bulk upload support for recruiter workflows</li>
          <li>- Consistent scoring against one job description</li>
          <li>- Designed for ranked shortlist decisions</li>
        </ul>
      </div>
    </section>
  );
}