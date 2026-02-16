import { NextRequest, NextResponse } from "next/server";
import { createPendingReview, getCollegeById, listReviews } from "@/lib/repository";
import type { ReviewCategoryScores } from "@/lib/types";

export async function GET(request: NextRequest) {
  const collegeId = request.nextUrl.searchParams.get("collegeId");
  const status = request.nextUrl.searchParams.get("status") === "pending" ? "pending" : "approved";

  if (!collegeId) {
    return NextResponse.json({ error: "collegeId is required" }, { status: 400 });
  }

  if (!getCollegeById(collegeId)) {
    return NextResponse.json({ error: "Unknown collegeId" }, { status: 404 });
  }

  return NextResponse.json({
    collegeId,
    status,
    rows: listReviews(collegeId, status),
  });
}

type SubmitPayload = {
  collegeId?: string;
  authorAlias?: string;
  graduationYear?: number;
  text?: string;
  verified?: boolean;
  scores?: ReviewCategoryScores;
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as SubmitPayload;

  if (!body.collegeId || !getCollegeById(body.collegeId)) {
    return NextResponse.json({ error: "Valid collegeId is required" }, { status: 400 });
  }

  if (!body.authorAlias || body.authorAlias.trim().length < 2) {
    return NextResponse.json({ error: "authorAlias must be at least 2 characters" }, { status: 400 });
  }

  if (!body.text || body.text.trim().length < 30) {
    return NextResponse.json({ error: "Review text must be at least 30 characters" }, { status: 400 });
  }

  if (!body.scores) {
    return NextResponse.json({ error: "scores are required" }, { status: 400 });
  }

  const values = Object.values(body.scores);
  const invalidScore = values.some((value) => value < 1 || value > 5 || !Number.isFinite(value));
  if (invalidScore) {
    return NextResponse.json({ error: "All score values must be between 1 and 5" }, { status: 400 });
  }

  const saved = createPendingReview({
    collegeId: body.collegeId,
    authorAlias: body.authorAlias.trim(),
    verified: Boolean(body.verified),
    graduationYear: body.graduationYear,
    text: body.text.trim(),
    scores: body.scores,
  });

  return NextResponse.json({
    message: "Review submitted for moderation",
    reviewId: saved.id,
  });
}
