type ProgressProps = {
  value: number;
};

export function Progress({ value }: ProgressProps) {
  return (
    <div className="h-2 rounded-full bg-white/10">
      <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${value}%` }} />
    </div>
  );
}