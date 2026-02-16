import { NextResponse } from "next/server";
import { calculateLoveScore, calculateVibeScore } from "@/lib/scoring";
import { getCollegeById, listReviews } from "@/lib/repository";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(_: Request, context: Context) {
  const { id } = await context.params;
  const college = getCollegeById(id);

  if (!college) {
    return NextResponse.json({ error: "College not found" }, { status: 404 });
  }

  const reviews = listReviews(college.id, "approved");

  return NextResponse.json({
    collegeId: college.id,
    name: college.name,
    score: calculateVibeScore(college.subscores),
    loveScore: calculateLoveScore(college, reviews),
    subscores: college.subscores,
    confidence: college.confidence,
    lastUpdated: college.lastUpdated,
    explanation: {
      studentSentiment: "Structured student review scores and recent sentiment notes.",
      campusActivity: "Frequency of events, club activity, and week-to-week campus momentum.",
      safetyTrend: "Normalized incidents with trend weighting from official records.",
      outcomeValue: "Graduation + earnings outcomes relative to peer schools.",
      affordabilityFit: "Cost pressure adjusted by tuition and outcome mix.",
    },
  });
}
