export type TalentLensResult = {
  overallScore: number;
  scoreBreakdown: Array<{
    label: string;
    score: number;
  }>;
  skillMatches: string[];
  skillGaps: string[];
  keywordSuggestions: string[];
  improvementTips: string[];
  strengthSummary: string;
};