import type { SkillLabel } from "./shared";

export type CandidateScore = {
  id: string;
  name: string;
  score: number;
  matchSkills: SkillLabel[];
  gapSkills: SkillLabel[];
};