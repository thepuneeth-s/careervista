import type { TalentLensResult } from "@/types/talentlens";

type RunTalentLensInput = {
  jobDescription: string;
  resume: File;
};

export function useTalentLens() {
  async function runTalentLens({ jobDescription, resume }: RunTalentLensInput): Promise<TalentLensResult> {
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("resume", resume);

    const response = await fetch("/api/talentlens", {
      method: "POST",
      body: formData,
    });

    const payload = (await response.json()) as Partial<TalentLensResult> & { message?: string };

    if (!response.ok) {
      throw new Error(payload.message ?? "TalentLens analysis failed.");
    }

    if (
      payload.overallScore === undefined ||
      !payload.scoreBreakdown ||
      !payload.skillMatches ||
      !payload.skillGaps ||
      !payload.keywordSuggestions ||
      !payload.improvementTips ||
      !payload.strengthSummary
    ) {
      throw new Error("Unexpected TalentLens response format.");
    }

    return payload as TalentLensResult;
  }

  return { runTalentLens };
}