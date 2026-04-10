import type { FitRankAnalysisResult } from "@/types/fitrank";

type RunFitRankInput = {
  jobDescription: string;
  resumes: File[];
};

export function useFitRank() {
  async function runFitRank({ jobDescription, resumes }: RunFitRankInput): Promise<FitRankAnalysisResult> {
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);

    for (const resume of resumes) {
      formData.append("resumes", resume);
    }

    const response = await fetch("/api/fitrank", {
      method: "POST",
      body: formData,
    });

    const payload = (await response.json()) as Partial<FitRankAnalysisResult> & { message?: string };

    if (!response.ok) {
      throw new Error(payload.message ?? "FitRank analysis failed.");
    }

    if (!payload.candidates || !payload.summary || !payload.distribution || !payload.csvRows) {
      throw new Error("Unexpected FitRank response format.");
    }

    return payload as FitRankAnalysisResult;
  }

  return { runFitRank };
}