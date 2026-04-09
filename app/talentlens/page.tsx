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

export default function TalentLensPage() {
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
        <ResumeUpload />
        <div className="space-y-6">
          <JobDescriptionInput />
          <FitScoreCard />
          <ScoreBreakdown />
        </div>
      </RevealSection>

      <RevealSection delay={0.24} className="mx-auto mt-6 grid w-full max-w-7xl gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <SkillMatchPanel />
          <KeywordSuggestions />
        </div>
        <div className="space-y-6">
          <SkillGapPanel />
          <StrengthSummary />
          <ImprovementTips />
        </div>
      </RevealSection>
    </MotionMain>
  );
}