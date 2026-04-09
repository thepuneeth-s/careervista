type ErrorStateProps = {
  title?: string;
  description?: string;
};

export function ErrorState({
  title = "Something went wrong",
  description = "Try again after checking your upload or API payload.",
}: ErrorStateProps) {
  return (
    <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-100">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 leading-6">{description}</p>
    </div>
  );
}