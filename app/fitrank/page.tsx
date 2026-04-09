import { Navbar } from "@/components/shared/Navbar";
import { ModeToggle } from "@/components/shared/ModeToggle";
import { PageHeader } from "@/components/shared/PageHeader";
import { UploadZone } from "@/components/fitrank/UploadZone";
import { JobDescriptionInput } from "@/components/fitrank/JobDescriptionInput";
import { SummaryStats } from "@/components/fitrank/SummaryStats";
import { CandidateTable } from "@/components/fitrank/CandidateTable";
import { ScoreChart } from "@/components/fitrank/ScoreChart";
import { ExportButton } from "@/components/fitrank/ExportButton";
import { MotionMain, RevealBlock, RevealSection } from "@/components/shared/MotionPrimitives";

export default function FitRankPage() {
  return (
    <MotionMain className="min-h-screen px-6 py-8 md:px-10 lg:px-12">
      <RevealBlock delay={0.04}>
        <Navbar rightSlot={<ModeToggle activeMode="fitrank" />} />
      </RevealBlock>

      <RevealSection delay={0.1}>
        <PageHeader
          eyebrow="FitRank"
          title="Resume Screener for hiring teams"
          description="Upload multiple resume PDFs and one job description to generate a ranked candidate list with match and gap skill highlights."
        />
      </RevealSection>

      <RevealSection delay={0.16} className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <UploadZone />
        <div className="space-y-6">
          <JobDescriptionInput />
          <SummaryStats />
        </div>
      </RevealSection>

      <RevealSection delay={0.24} className="mx-auto mt-6 w-full max-w-7xl space-y-4">
        <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] p-5">
          <div>
            <h2 className="text-lg font-semibold text-white">Ranked candidate dashboard</h2>
            <p className="mt-1 text-sm text-slate-300">
              Review score bars, skill-tag matches, and score distribution before shortlisting.
            </p>
          </div>
          <ExportButton />
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <CandidateTable />
          <ScoreChart />
        </div>
      </RevealSection>
    </MotionMain>
  );
}