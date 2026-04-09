import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    mode: "talentlens",
    status: "ready-for-integration",
    message: "TalentLens accepts a resume and job description, then returns fit score, skill matches, skill gaps, and coaching suggestions.",
    outputs: ["overallScore", "scoreBreakdown", "skillMatches", "skillGaps", "keywordSuggestions", "improvementTips"],
  });
}