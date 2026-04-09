import type { SkillLabel } from "./shared";

export type TalentLensResult = {
  overallScore: number;
  matchSkills: SkillLabel[];
  gapSkills: SkillLabel[];
  tips: string[];
};