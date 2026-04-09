import Link from "next/link";
import { ArrowRight, BarChart3, FileText, Sparkles, Users } from "lucide-react";
import { MotionMain, RevealSection, StaggerGrid, StaggerItem } from "@/components/shared/MotionPrimitives";
import { ThemeLogo } from "@/components/shared/ThemeLogo";

const platformFeatures = [
  {
    icon: Users,
    title: "FitRank",
    text: "Upload multiple resumes and rank candidates by relevance score.",
  },
  {
    icon: FileText,
    title: "TalentLens",
    text: "Analyze one resume, highlight strengths, and identify skill gaps.",
  },
  {
    icon: BarChart3,
    title: "Data Export",
    text: "Review similarity distribution charts and integrate with HR workflows via CSV export.",
  },
];

export default function FeaturesPage() {
  return (
    <MotionMain className="relative min-h-screen overflow-hidden px-6 py-8 md:px-10 lg:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.12),transparent_28%)]" />

      <RevealSection delay={0.08} className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-7xl flex-col justify-center gap-8">
        <div className="glass rounded-[2rem] p-8 md:p-12 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200">
              <ThemeLogo size={26} className="h-6 w-6 rounded-md border border-white/15" priority />
              <Sparkles className="h-4 w-4 text-indigo-300" />
              CareerVista | Dual-mode AI career platform
            </div>
            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
              One product for hiring teams and job seekers.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
              CareerVista combines FitRank for HR resume screening and TalentLens for resume coaching. Upload PDFs,
              compare against a job description, and get skill-focused match insights.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/fitrank"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-400"
              >
                Open FitRank <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/talentlens"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/10"
              >
                Open TalentLens
              </Link>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <div className="glass rounded-2xl p-5 shadow-[0_10px_40px_rgba(15,23,42,0.35)]">
              <ThemeLogo size={88} className="h-20 w-20 rounded-xl border border-white/20" priority />
              <p className="mt-3 text-sm leading-6 text-slate-300">Seamless theme integration ensures a beautiful and native-feeling experience in both light and dark modes.</p>
            </div>

            <StaggerGrid className="grid gap-4 md:grid-cols-2 lg:grid-cols-1" delay={0.06}>
              {platformFeatures.map((feature) => (
                <StaggerItem key={feature.title} className="glass rounded-2xl p-5 shadow-[0_10px_40px_rgba(15,23,42,0.35)]">
                  <feature.icon className="mb-4 h-5 w-5 text-indigo-300" />
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{feature.text}</p>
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