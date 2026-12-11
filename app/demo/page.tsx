"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleHelp,
  FileText,
  Filter,
  Lightbulb,
  Search,
  Sparkles,
  Target,
  Users,
  WandSparkles,
} from "lucide-react";
import { ThemeLogo } from "@/components/shared/ThemeLogo";
import { exportToCsv } from "@/lib/exporter";
import type { CandidateScore, FitRankCsvRow } from "@/types/fitrank";

type DemoMode = "fitrank" | "talentlens";

const sampleCandidates: CandidateScore[] = [
  {
    id: "maya",
    name: "Maya Chen",
    score: 94,
    matchSkills: ["React", "TypeScript", "Next.js", "Design systems"],
    gapSkills: ["GraphQL"],
  },
  {
    id: "jordan",
    name: "Jordan Lee",
    score: 87,
    matchSkills: ["React", "Accessibility", "Testing", "REST APIs"],
    gapSkills: ["Next.js", "Performance"],
  },
  {
    id: "alex",
    name: "Alex Morgan",
    score: 79,
    matchSkills: ["TypeScript", "Next.js", "CSS"],
    gapSkills: ["Testing", "Design systems"],
  },
  {
    id: "sam",
    name: "Sam Rivera",
    score: 68,
    matchSkills: ["React", "JavaScript"],
    gapSkills: ["TypeScript", "Accessibility", "Testing"],
  },
];

const scoreBreakdown = [
  { label: "Skills alignment", score: 91, color: "bg-emerald-400" },
  { label: "Experience relevance", score: 84, color: "bg-sky-400" },
  { label: "Keyword coverage", score: 76, color: "bg-violet-400" },
  { label: "Impact clarity", score: 68, color: "bg-amber-400" },
];

const scoreDistribution = [
  { range: "90–100", count: 4, color: "bg-emerald-400" },
  { range: "80–89", count: 7, color: "bg-sky-400" },
  { range: "70–79", count: 9, color: "bg-indigo-400" },
  { range: "60–69", count: 5, color: "bg-violet-400" },
  { range: "<60", count: 2, color: "bg-rose-400" },
];

const improvementTips = [
  "Quantify the impact of your latest product launch with adoption or conversion metrics.",
  "Add a concise example of automated testing in a recent project.",
  "Move your design-system experience higher in the experience section.",
];

export default function DemoPage() {
  const [mode, setMode] = useState<DemoMode>("fitrank");
  const [candidateFilter, setCandidateFilter] = useState<"all" | "shortlist">("all");
  const [selectedCandidateId, setSelectedCandidateId] = useState(sampleCandidates[0].id);
  const [query, setQuery] = useState("");

  const visibleCandidates = useMemo(() => {
    return sampleCandidates.filter((candidate) => {
      const matchesFilter = candidateFilter === "all" || candidate.score >= 85;
      return matchesFilter && candidate.name.toLowerCase().includes(query.toLowerCase());
    });
  }, [candidateFilter, query]);

  const selectedCandidate =
    visibleCandidates.find((candidate) => candidate.id === selectedCandidateId) ??
    visibleCandidates[0] ??
    sampleCandidates[0];

  function downloadSampleCsv() {
    const rows: FitRankCsvRow[] = sampleCandidates.map((candidate, index) => ({
      rank: index + 1,
      candidate: candidate.name,
      score: candidate.score,
      matchSkills: candidate.matchSkills.join(", "),
      gapSkills: candidate.gapSkills.join(", "),
    }));
    const csv = exportToCsv(rows);
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "careervista-demo-candidates.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main className="min-h-screen px-4 pb-14 pt-5 sm:px-6 lg:px-10">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <Link href="/features" className="flex items-center gap-3 font-semibold text-white">
          <ThemeLogo size={38} className="h-10 w-10 rounded-full border border-white/15" />
          <span className="text-lg">CareerVista</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/features"
            className="hidden rounded-full px-3 py-2 text-sm text-slate-300 transition hover:text-white sm:inline-flex"
          >
            Features
          </Link>
          <Link
            href={mode === "fitrank" ? "/fitrank" : "/talentlens"}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            style={{ color: "#020617" }}
          >
            Try the real app <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      </header>

      <section className="mx-auto mt-12 w-full max-w-7xl md:mt-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-medium text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" />
              INTERACTIVE PRODUCT TOUR
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Better hiring starts with
              <span className="block bg-gradient-to-r from-sky-300 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
                a clearer view.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore how CareerVista helps hiring teams rank talent and helps job seekers make their next application stronger.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-300/10 text-amber-200">
              <CircleHelp className="h-4 w-4" />
            </div>
            <span>Sample data · No upload needed</span>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Choose a product demo" className="inline-flex rounded-full border border-white/10 bg-slate-900/80 p-1.5">
            <button
              id="fitrank-tab"
              type="button"
              role="tab"
              aria-selected={mode === "fitrank"}
              aria-controls="demo-panel"
              onClick={() => setMode("fitrank")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                mode === "fitrank" ? "bg-sky-400 text-slate-950 shadow-lg shadow-sky-950/30" : "text-slate-300 hover:text-white"
              }`}
            >
              <Users className="h-4 w-4" /> FitRank
            </button>
            <button
              id="talentlens-tab"
              type="button"
              role="tab"
              aria-selected={mode === "talentlens"}
              aria-controls="demo-panel"
              onClick={() => setMode("talentlens")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                mode === "talentlens" ? "bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-950/30" : "text-slate-300 hover:text-white"
              }`}
            >
              <FileText className="h-4 w-4" /> TalentLens
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Demo workspace
          </div>
        </div>

        <div
          id="demo-panel"
          role="tabpanel"
          aria-labelledby={mode === "fitrank" ? "fitrank-tab" : "talentlens-tab"}
          className="mt-5 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d1527]/90 shadow-[0_32px_100px_rgba(2,6,23,0.5)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                mode === "fitrank" ? "bg-sky-400/10 text-sky-300" : "bg-emerald-400/10 text-emerald-300"
              }`}>
                {mode === "fitrank" ? <Users className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{mode === "fitrank" ? "FitRank workspace" : "TalentLens workspace"}</p>
                <p className="text-xs text-slate-400">{mode === "fitrank" ? "Frontend Engineer · Product team" : "Resume review · Senior Product Designer"}</p>
              </div>
            </div>
            <span className="rounded-full border border-amber-300/20 bg-amber-300/[0.08] px-3 py-1 text-[11px] font-medium tracking-wide text-amber-100">
              PREVIEW WITH SAMPLE DATA
            </span>
          </div>

          {mode === "fitrank" ? (
            <FitRankDemo
              candidates={visibleCandidates}
              selectedCandidate={selectedCandidate}
              candidateFilter={candidateFilter}
              query={query}
              onCandidateFilterChange={setCandidateFilter}
              onQueryChange={setQuery}
              onSelectCandidate={setSelectedCandidateId}
              onDownload={downloadSampleCsv}
            />
          ) : (
            <TalentLensDemo />
          )}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <FeatureNote icon={Target} title="Understand the match" text="See role alignment at a glance, with the skills behind each score." />
          <FeatureNote icon={BarChart3} title="Make informed decisions" text="Turn resume details into clear, comparable insights." />
          <FeatureNote icon={WandSparkles} title="Know what to do next" text="Surface practical next steps for recruiters and candidates." />
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-indigo-500/[0.12] via-sky-500/[0.08] to-emerald-500/[0.08] p-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <h2 className="text-lg font-semibold text-white">Ready to try it with your own workflow?</h2>
            <p className="mt-1 text-sm text-slate-300">Open the live workspace to analyze your own resume PDFs.</p>
          </div>
          <Link
            href={mode === "fitrank" ? "/fitrank" : "/talentlens"}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Open {mode === "fitrank" ? "FitRank" : "TalentLens"} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-5 text-center text-xs leading-5 text-slate-500">
          Demo scores and profiles are illustrative. FitRank ranks resumes using local token similarity; AI-generated insights depend on server configuration.
        </p>
      </section>
    </main>
  );
}

type FitRankDemoProps = {
  candidates: CandidateScore[];
  selectedCandidate: CandidateScore;
  candidateFilter: "all" | "shortlist";
  query: string;
  onCandidateFilterChange: (filter: "all" | "shortlist") => void;
  onQueryChange: (query: string) => void;
  onSelectCandidate: (id: string) => void;
  onDownload: () => void;
};

function FitRankDemo({
  candidates,
  selectedCandidate,
  candidateFilter,
  query,
  onCandidateFilterChange,
  onQueryChange,
  onSelectCandidate,
  onDownload,
}: FitRankDemoProps) {
  return (
    <div className="p-4 sm:p-7">
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Resumes screened" value="24" detail="Across this role" icon={Users} />
        <MetricCard label="Top match" value="94%" detail="Maya Chen" icon={Target} accent="sky" />
        <MetricCard label="Median score" value="76%" detail="Strong talent pool" icon={BarChart3} accent="violet" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="rounded-2xl border border-white/[0.08] bg-slate-950/35 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">Ranked candidates</h2>
              <p className="mt-1 text-xs text-slate-400">Ordered by role relevance with matched skills and gaps.</p>
            </div>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-300/30 hover:text-white"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" /> Export CSV
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <label className="relative min-w-44 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(event) => onQueryChange(event.target.value)}
                placeholder="Search candidates"
                aria-label="Search candidates"
                className="w-full rounded-lg border border-white/10 bg-white/[0.03] py-2 pl-9 pr-3 text-xs text-white outline-none placeholder:text-slate-500 focus:border-sky-300/40"
              />
            </label>
            <label className="relative inline-flex items-center">
              <Filter className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-slate-400" />
              <select
                value={candidateFilter}
                onChange={(event) => onCandidateFilterChange(event.target.value as "all" | "shortlist")}
                aria-label="Filter candidates"
                className="appearance-none rounded-lg border border-white/10 bg-slate-900 py-2 pl-8 pr-8 text-xs text-slate-200 outline-none focus:border-sky-300/40"
              >
                <option value="all">All candidates</option>
                <option value="shortlist">Shortlist · 85%+</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-500" />
            </label>
          </div>

          <div className="mt-3 space-y-2">
            {candidates.length === 0 ? (
              <p className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-6 text-center text-sm text-slate-400">
                No candidates match this search. Try another name or filter.
              </p>
            ) : candidates.map((candidate, index) => (
              <button
                key={candidate.id}
                type="button"
                onClick={() => onSelectCandidate(candidate.id)}
                aria-pressed={candidate.id === selectedCandidate.id}
                className={`w-full rounded-xl border p-3 text-left transition sm:p-4 ${
                  candidate.id === selectedCandidate.id
                    ? "border-sky-300/30 bg-sky-300/[0.06]"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-300/20 to-indigo-400/20 text-xs font-semibold text-sky-100">
                    {candidate.name.split(" ").map((part) => part[0]).join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-white">{candidate.name}</span>
                      <span className="text-[11px] text-slate-500">#{index + 1}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400" style={{ width: `${candidate.score}%` }} />
                      </div>
                      <span className="w-9 text-right text-xs font-semibold text-sky-200">{candidate.score}%</span>
                    </div>
                  </div>
                  <ArrowRight className={`hidden h-4 w-4 sm:block ${candidate.id === selectedCandidate.id ? "text-sky-300" : "text-slate-600"}`} />
                </div>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
            <BriefcaseBusiness className="h-3.5 w-3.5" />
            Job description · Frontend Engineer, Product Experience
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-white/[0.08] bg-slate-950/35 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-semibold text-white">Candidate snapshot</h2>
                <p className="mt-1 text-xs text-slate-400">Selected profile · {selectedCandidate.name}</p>
              </div>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 text-[11px] text-emerald-200">
                {selectedCandidate.score >= 85 ? "Shortlist" : "Review"}
              </span>
            </div>
            <div className="mt-4 space-y-4">
              <SkillGroup label="Matched skills" skills={selectedCandidate.matchSkills} tone="green" />
              <SkillGroup label="Potential gaps" skills={selectedCandidate.gapSkills} tone="amber" />
            </div>
          </section>
          <ScoreDistribution />
        </div>
      </div>
    </div>
  );
}

function TalentLensDemo() {
  return (
    <div className="p-4 sm:p-7">
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Overall role fit" value="82%" detail="Good alignment" icon={Target} accent="green" />
        <MetricCard label="Skills matched" value="8 / 10" detail="Core design toolkit" icon={Check} accent="sky" />
        <MetricCard label="Next steps" value="3" detail="Prioritized suggestions" icon={Lightbulb} accent="amber" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[0.78fr_1.22fr]">
        <section className="rounded-2xl border border-white/[0.08] bg-slate-950/35 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">Role fit</h2>
              <p className="mt-1 text-xs text-slate-400">Resume compared with target role</p>
            </div>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 text-[11px] text-emerald-200">Strong start</span>
          </div>
          <div className="my-7 flex justify-center">
            <div
              className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{ background: "conic-gradient(#34d399 0deg 295deg, rgba(148,163,184,.13) 295deg 360deg)" }}
              aria-label="Overall role fit: 82 percent"
              role="img"
            >
              <div className="flex h-[8.15rem] w-[8.15rem] flex-col items-center justify-center rounded-full bg-[#0e172a]">
                <span className="text-4xl font-semibold tracking-tight text-white">82<span className="text-xl text-emerald-300">%</span></span>
                <span className="mt-1 text-[11px] text-slate-400">overall fit</span>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {scoreBreakdown.map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-slate-300">{item.label}</span>
                  <span className="text-slate-400">{item.score}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.score}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-sky-300/10 bg-sky-300/[0.04] p-3 text-xs leading-5 text-slate-300">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
            Clear impact metrics could make your strongest work easier to spot.
          </div>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-emerald-300/10 bg-emerald-300/[0.035] p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-300/10 text-emerald-200"><Check className="h-4 w-4" /></div>
              <div><h2 className="text-sm font-semibold text-white">Your strengths</h2><p className="text-[11px] text-slate-400">Already aligned to the role</p></div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Product discovery", "Figma", "Prototyping", "Design systems", "User research", "Collaboration"].map((skill) => (
                <span key={skill} className="rounded-full border border-emerald-300/15 bg-emerald-300/[0.07] px-2.5 py-1 text-[11px] text-emerald-100">{skill}</span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              Strong end-to-end product design experience, with clear evidence of partnering across product and engineering.
            </p>
          </section>

          <section className="rounded-2xl border border-amber-300/10 bg-amber-300/[0.035] p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-300/10 text-amber-200"><Target className="h-4 w-4" /></div>
              <div><h2 className="text-sm font-semibold text-white">Skills to highlight</h2><p className="text-[11px] text-slate-400">Role keywords to consider</p></div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Accessibility", "Design metrics", "A/B testing", "Workshop facilitation"].map((skill) => (
                <span key={skill} className="rounded-full border border-amber-300/15 bg-amber-300/[0.07] px-2.5 py-1 text-[11px] text-amber-100">{skill}</span>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              If these are part of your experience, add a concrete example rather than listing keywords alone.
            </p>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-slate-950/35 p-4 sm:col-span-2 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-semibold text-white">Your improvement plan</h2>
                <p className="mt-1 text-xs text-slate-400">Small, focused edits to strengthen your next application.</p>
              </div>
              <span className="rounded-full border border-indigo-300/15 bg-indigo-300/[0.07] px-2.5 py-1 text-[11px] text-indigo-200">3 suggestions</span>
            </div>
            <ol className="mt-4 space-y-3">
              {improvementTips.map((tip, index) => (
                <li key={tip} className="flex gap-3 text-xs leading-5 text-slate-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[10px] font-semibold text-slate-300">{index + 1}</span>
                  {tip}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
      <div className="mt-5 flex items-start gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-xs leading-5 text-slate-400">
        <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
        Sample profile: Senior Product Designer · The live workflow accepts one resume PDF and one target job description.
      </div>
    </div>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  icon: typeof Users;
  accent?: "sky" | "violet" | "green" | "amber";
};

function MetricCard({ label, value, detail, icon: Icon, accent = "sky" }: MetricCardProps) {
  const accentClasses = {
    sky: "bg-sky-300/10 text-sky-200",
    violet: "bg-violet-300/10 text-violet-200",
    green: "bg-emerald-300/10 text-emerald-200",
    amber: "bg-amber-300/10 text-amber-200",
  };
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-slate-950/35 p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-white">{value}</p>
          <p className="mt-1 text-[11px] text-slate-500">{detail}</p>
        </div>
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${accentClasses[accent]}`}><Icon className="h-4 w-4" /></span>
      </div>
    </div>
  );
}

function SkillGroup({ label, skills, tone }: { label: string; skills: string[]; tone: "green" | "amber" }) {
  const styles = tone === "green"
    ? "border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-100"
    : "border-amber-300/15 bg-amber-300/[0.07] text-amber-100";
  return (
    <div>
      <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => <span key={skill} className={`rounded-full border px-2.5 py-1 text-[11px] ${styles}`}>{skill}</span>)}
      </div>
    </div>
  );
}

function ScoreDistribution() {
  const maxCount = Math.max(...scoreDistribution.map((item) => item.count));
  return (
    <section className="rounded-2xl border border-white/[0.08] bg-slate-950/35 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div><h2 className="text-sm font-semibold text-white">Score distribution</h2><p className="mt-1 text-[11px] text-slate-400">Candidate count by match range</p></div>
        <BarChart3 className="h-4 w-4 text-slate-500" />
      </div>
      <div className="mt-4 space-y-2.5">
        {scoreDistribution.map((item) => (
          <div key={item.range} className="grid grid-cols-[3.5rem_1fr_1rem] items-center gap-2 text-[11px]">
            <span className="text-slate-400">{item.range}</span>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div className={`h-full rounded-full ${item.color}`} style={{ width: `${(item.count / maxCount) * 100}%` }} />
            </div>
            <span className="text-right text-slate-300">{item.count}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeatureNote({ icon: Icon, title, text }: { icon: typeof Target; title: string; text: string }) {
  return (
    <article className="flex gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-indigo-200"><Icon className="h-4 w-4" /></div>
      <div><h2 className="text-sm font-medium text-white">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-400">{text}</p></div>
    </article>
  );
}
