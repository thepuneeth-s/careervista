export type CandidateScore = {
  id: string;
  name: string;
  score: number;
  matchSkills: string[];
  gapSkills: string[];
};

export type ScoreDistributionEntry = {
  range: string;
  count: number;
};

export type FitRankSummary = {
  resumes: number;
  topMatch: number;
  medianScore: number;
};

export type FitRankCsvRow = {
  rank: number;
  candidate: string;
  score: number;
  matchSkills: string;
  gapSkills: string;
};

export type FitRankAnalysisResult = {
  candidates: CandidateScore[];
  summary: FitRankSummary;
  distribution: ScoreDistributionEntry[];
  csvRows: FitRankCsvRow[];
};