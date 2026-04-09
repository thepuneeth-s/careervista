import Link from "next/link";

type ModeToggleProps = {
  activeMode: "fitrank" | "talentlens";
};

export function ModeToggle({ activeMode }: ModeToggleProps) {
  const target = activeMode === "fitrank" ? "/talentlens" : "/fitrank";
  const label = activeMode === "fitrank" ? "Switch to TalentLens" : "Switch to FitRank";

  return (
    <Link
      href={target}
      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
    >
      {label}
    </Link>
  );
}