import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    mode: "fitrank",
    status: "ready-for-integration",
    message: "FitRank accepts multiple resume PDFs and a job description, then returns ranked candidates with match and gap skill highlights.",
    outputs: ["rankedCandidates", "summaryStats", "scoreDistribution", "csvExportRows"],
  });
}