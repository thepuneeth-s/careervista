import Link from "next/link";
import { ArrowRight, BarChart3, FileText, Users } from "lucide-react";
import { MotionMain, RevealSection, StaggerGrid, StaggerItem } from "@/components/shared/MotionPrimitives";
import { ThemeLogo } from "@/components/shared/ThemeLogo";

const platformFeatures = [
  {
    icon: Users,
    title: "FitRank",
    titleClass: "text-sky-200",
    iconWrapClass: "border-sky-300/35 bg-sky-300/10 text-sky-200",
    accentClass: "bg-gradient-to-r from-sky-400/70 to-indigo-400/40",
    highlight: "Bulk resume ranking powered by AI",
    text: "Upload multiple resumes and instantly rank candidates based on job relevance and similarity scores.",
  },
  {
    icon: FileText,
    title: "TalentLens",
    titleClass: "text-emerald-200",
    iconWrapClass: "border-emerald-300/35 bg-emerald-300/10 text-emerald-200",
    accentClass: "bg-gradient-to-r from-emerald-400/70 to-cyan-400/40",
    highlight: "Deep resume analysis and improvement insights",
    text: "Evaluate a single resume with AI-driven feedback, highlighting strengths, weaknesses, and skill gaps.",
  },
  {
    icon: BarChart3,
    title: "Data Export",
    titleClass: "text-violet-200",
    iconWrapClass: "border-violet-300/35 bg-violet-300/10 text-violet-200",
    accentClass: "bg-gradient-to-r from-violet-400/70 to-indigo-400/40",
    highlight: "Actionable insights, ready to use",
    text: "Visualize candidate distribution and export structured data (CSV) for seamless HR workflow integration.",
  },
];

export default function FeaturesPage() {
  return (
    <MotionMain className="relative min-h-screen overflow-hidden px-6 py-8 md:px-10 lg:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.12),transparent_28%)]" />

      <RevealSection delay={0.08} className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col justify-center gap-8">
        <div className="glass rounded-[2rem] p-8 md:p-12 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200">
              <ThemeLogo size={26} className="h-6 w-6 rounded-full border border-white/15" priority />
              CareerVista | Dual-mode AI career platform
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
              <span className="text-slate-100">Rank Talent. Refine Resumes.</span>{" "}
              <span className="bg-gradient-to-r from-sky-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                Hire Smarter.
              </span>
            </h1>
            <div className="mt-5 max-w-2xl border-l-2 border-sky-300/70 pl-4">
              <p className="text-base font-medium leading-8 text-slate-100 md:text-lg">
                We turn resumes into insights, and insights into hiring decisions.
              </p>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-[1.02rem]">
              CareerVista uses AI to analyze, score, and improve resumes—helping recruiters find the best candidates and candidates land the right roles.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/fitrank"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_rgba(59,130,246,0.3)] transition-all duration-300 hover:from-sky-400 hover:via-blue-400 hover:to-indigo-400 hover:shadow-[0_14px_28px_rgba(79,70,229,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Open FitRank <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/talentlens"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-300 hover:border-emerald-300/45 hover:from-emerald-500/20 hover:to-cyan-500/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Open TalentLens
              </Link>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <StaggerGrid className="grid gap-4 md:grid-cols-2 lg:grid-cols-1" delay={0.06}>
              {platformFeatures.map((feature) => (
                <StaggerItem key={feature.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-5 shadow-[0_10px_36px_rgba(15,23,42,0.33)] backdrop-blur-sm transition-colors duration-300 hover:border-white/20">
                  <div className={`mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full border ${feature.iconWrapClass}`}>
                    <feature.icon className="h-4 w-4" />
                  </div>
                  <h3 className={`text-[1.35rem] font-semibold ${feature.titleClass}`}>{feature.title}</h3>
                  <p className="mt-2 text-sm font-medium leading-6 text-slate-100">{feature.highlight}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{feature.text}</p>
                  <div className={`mt-4 h-px w-full ${feature.accentClass}`} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
        </div>
      </RevealSection>
    </MotionMain>
  );
}