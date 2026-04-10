import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeLogo } from "@/components/shared/ThemeLogo";

type NavbarProps = {
  rightSlot?: React.ReactNode;
};

export function Navbar({ rightSlot }: NavbarProps) {
  return (
    <header className="mx-auto mb-8 flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">
      <Link href="/features" className="flex items-center gap-3 font-semibold text-white">
        <ThemeLogo size={36} className="h-9 w-9 rounded-full border border-white/15" />
        <span>CareerVista</span>
      </Link>
      <div className={cn("flex items-center gap-3")}>{rightSlot}</div>
    </header>
  );
}