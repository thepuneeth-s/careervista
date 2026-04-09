export type AnalysisStatus = "idle" | "uploading" | "analyzing" | "complete" | "error";

export type SkillLabel = {
  name: string;
  level?: number;
};