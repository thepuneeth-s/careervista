"use client";

import { useState } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { ModeToggle } from "@/components/shared/ModeToggle";
import { PageHeader } from "@/components/shared/PageHeader";
import { UploadZone } from "@/components/fitrank/UploadZone";
import { JobDescriptionInput } from "@/components/fitrank/JobDescriptionInput";
import { SummaryStats } from "@/components/fitrank/SummaryStats";
import { CandidateTable } from "@/components/fitrank/CandidateTable";
import { ScoreChart } from "@/components/fitrank/ScoreChart";
import { ExportButton } from "@/components/fitrank/ExportButton";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { MotionMain, RevealBlock, RevealSection } from "@/components/shared/MotionPrimitives";
import { useFitRank } from "@/hooks/useFitRank";
import type { FitRankAnalysisResult } from "@/types/fitrank";

export default function FitRankPage() {
  const { runFitRank } = useFitRank();

  const [resumes, setResumes] = useState<File[]>([]);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<FitRankAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canRun = resumes.length > 0 && jobDescription.trim().length > 0 && !isLoading;

  async function handleRunFitRank() {
    if (!canRun) return;

    setIsLoading(true);
    setError(null);

    try {
      const analysis = await runFitRank({
        jobDescription,
        resumes,
      });

      setResult(analysis);
    } catch (runError) {
      const message = runError instanceof Error ? runError.message : "FitRank analysis failed.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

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
        <UploadZone files={resumes} onFilesChange={setResumes} />
        <div className="space-y-6">
          <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
          <section className="glass rounded-[1.75rem] p-6">
            <h2 className="text-lg font-semibold text-white">Run FitRank analysis</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Analyze uploaded resumes against the current job description and refresh the ranking dashboard.
            </p>
            <button
              onClick={handleRunFitRank}
              disabled={!canRun}
              className="mt-4 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:from-sky-400 hover:to-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Analyzing..." : "Run FitRank"}
            </button>
          </section>
          <SummaryStats
            resumes={result?.summary.resumes ?? 0}
            topMatch={result?.summary.topMatch ?? 0}
            medianScore={result?.summary.medianScore ?? 0}
          />
        </div>
      </RevealSection>

      <RevealSection delay={0.24} className="mx-auto mt-6 w-full max-w-7xl space-y-4">
        {error ? <ErrorState title="FitRank analysis failed" description={error} /> : null}

        <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] p-5">
          <div>
            <h2 className="text-lg font-semibold text-white">Ranked candidate dashboard</h2>
            <p className="mt-1 text-sm text-slate-300">
              Review score bars, skill-tag matches, and score distribution before shortlisting.
            </p>
          </div>
          <ExportButton rows={result?.csvRows ?? []} />
        </div>
        {isLoading ? (
          <LoadingState />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <CandidateTable candidates={result?.candidates ?? []} />
            <ScoreChart distribution={result?.distribution ?? []} />
          </div>
        )}
      </RevealSection>
    </MotionMain>
  );
}