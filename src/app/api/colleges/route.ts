import { NextRequest, NextResponse } from "next/server";
import { calculateVibeScore } from "@/lib/scoring";
import { listColleges } from "@/lib/repository";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search") ?? undefined;
  const state = request.nextUrl.searchParams.get("state") ?? undefined;
  const schoolType = request.nextUrl.searchParams.get("schoolType") ?? undefined;
  const vibeTag = request.nextUrl.searchParams.get("vibeTag") ?? undefined;

  const rows = listColleges({ search, state, schoolType, vibeTag }).map((college) => ({
    id: college.id,
    name: college.name,
    city: college.city,
    state: college.state,
    schoolType: college.schoolType,
    vibeScore: calculateVibeScore(college.subscores),
    confidence: college.confidence,
    summary: college.vibeSummary,
    tags: college.vibeTags,
    lastUpdated: college.lastUpdated,
  }));

  return NextResponse.json({ count: rows.length, rows });
}
