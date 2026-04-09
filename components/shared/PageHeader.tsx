type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="mx-auto mb-8 w-full max-w-7xl">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.24em] text-indigo-300">{eyebrow}</p>
      <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">{description}</p>
    </section>
  );
}