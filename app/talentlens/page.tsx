"use client";

import { useState } from "react";
import { Navbar } from "@/components/shared/Navbar";
import { ModeToggle } from "@/components/shared/ModeToggle";
import { PageHeader } from "@/components/shared/PageHeader";
import { ResumeUpload } from "@/components/talentlens/ResumeUpload";
import { JobDescriptionInput } from "@/components/talentlens/JobDescriptionInput";
import { FitScoreCard } from "@/components/talentlens/FitScoreCard";
import { ImprovementTips } from "@/components/talentlens/ImprovementTips";
import { ScoreBreakdown } from "@/components/talentlens/ScoreBreakdown";
import { SkillMatchPanel } from "@/components/talentlens/SkillMatchPanel";
import { SkillGapPanel } from "@/components/talentlens/SkillGapPanel";
import { KeywordSuggestions } from "@/components/talentlens/KeywordSuggestions";
import { StrengthSummary } from "@/components/talentlens/StrengthSummary";
import { MotionMain, RevealBlock, RevealSection } from "@/components/shared/MotionPrimitives";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingState } from "@/components/shared/LoadingState";
import { useTalentLens } from "@/hooks/useTalentLens";
import type { TalentLensResult } from "@/types/talentlens";

export default function TalentLensPage() {
  const { runTalentLens } = useTalentLens();

  const [resume, setResume] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<TalentLensResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canRun = Boolean(resume) && jobDescription.trim().length > 0 && !isLoading;

  async function handleRunTalentLens() {
    if (!resume || !canRun) return;

    setIsLoading(true);
    setError(null);

    try {
      const analysis = await runTalentLens({
        jobDescription,
        resume,
      });

      setResult(analysis);
    } catch (runError) {
      const message = runError instanceof Error ? runError.message : "TalentLens analysis failed.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <MotionMain className="min-h-screen px-6 py-8 md:px-10 lg:px-12">
      <RevealBlock delay={0.04}>
        <Navbar rightSlot={<ModeToggle activeMode="talentlens" />} />
      </RevealBlock>

      <RevealSection delay={0.1}>
        <PageHeader
          eyebrow="TalentLens"
          title="Resume coach for role alignment"
          description="Upload one resume, compare it against a target role, and get clear feedback on strengths, gaps, and keyword alignment."
        />
      </RevealSection>

      <RevealSection delay={0.16} className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <ResumeUpload file={resume} onFileChange={setResume} />
        <div className="space-y-6">
          <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
          <section className="glass rounded-[1.75rem] p-6">
            <h2 className="text-lg font-semibold text-white">Run TalentLens analysis</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Analyze your resume against the target role and generate real-time coaching insights.
            </p>
            <button
              onClick={handleRunTalentLens}
              disabled={!canRun}
              className="mt-4 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:from-emerald-400 hover:to-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Analyzing..." : "Run TalentLens"}
            </button>
          </section>
          <FitScoreCard score={result?.overallScore ?? 0} />
          <ScoreBreakdown sections={result?.scoreBreakdown ?? []} />
        </div>
      </RevealSection>

      <RevealSection delay={0.24} className="mx-auto mt-6 grid w-full max-w-7xl gap-6 lg:grid-cols-2">
        {error ? (
          <div className="lg:col-span-2">
            <ErrorState title="TalentLens analysis failed" description={error} />
          </div>
        ) : null}

        {isLoading ? (
          <div className="lg:col-span-2">
            <LoadingState />
          </div>
        ) : (
          <>
            <div className="space-y-6">
              <SkillMatchPanel matchedSkills={result?.skillMatches ?? []} />
              <KeywordSuggestions keywords={result?.keywordSuggestions ?? []} />
            </div>
            <div className="space-y-6">
              <SkillGapPanel missingSkills={result?.skillGaps ?? []} />
              <StrengthSummary
                summary={
                  result?.strengthSummary ??
                  "Run TalentLens analysis to generate a personalized strength summary for your current resume and target role."
                }
              />
              <ImprovementTips tips={result?.improvementTips ?? []} />
            </div>
          </>
        )}
      </RevealSection>
    </MotionMain>
  );
}