type JobDescriptionInputProps = {
  value?: string;
  onChange?: (value: string) => void;
};

export function JobDescriptionInput({ value = "", onChange }: JobDescriptionInputProps) {
  return (
    <section className="glass rounded-[1.75rem] p-6">
      <h2 className="text-lg font-semibold text-white">Target role description</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Paste the role posting to benchmark your resume against required skills, tools, and expected outcomes.
      </p>
      <textarea
        className="mt-4 min-h-40 w-full rounded-3xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-100 outline-none placeholder:text-slate-500"
        placeholder="Example: Seeking a Product Data Analyst with SQL, Python, experimentation, stakeholder communication, and dashboard ownership experience..."
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </section>
  );
}