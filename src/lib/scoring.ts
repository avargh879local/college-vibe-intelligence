import type { College, StudentReview, VibeSubscores } from "@/lib/types";

const WEIGHTS = {
  studentSentiment: 0.3,
  campusActivity: 0.2,
  safetyTrend: 0.2,
  outcomeValue: 0.15,
  affordabilityFit: 0.15,
} as const;

const LOVE_WEIGHTS = {
  studentSentiment: 0.45,
  social: 0.35,
  dorms: 0.2,
} as const;

export function calculateVibeScore(subscores: VibeSubscores): number {
  const weighted =
    subscores.studentSentiment * WEIGHTS.studentSentiment +
    subscores.campusActivity * WEIGHTS.campusActivity +
    subscores.safetyTrend * WEIGHTS.safetyTrend +
    subscores.outcomeValue * WEIGHTS.outcomeValue +
    subscores.affordabilityFit * WEIGHTS.affordabilityFit;

  return Math.round(weighted);
}

export function scoreToTier(score: number): "High" | "Medium" | "Watch" {
  if (score >= 78) return "High";
  if (score >= 62) return "Medium";
  return "Watch";
}

export function calculateLoveScore(college: College, reviews: StudentReview[]): number {
  const socialSignal = average(
    reviews.map((review) => (review.scores.social / 5) * 100),
    college.subscores.campusActivity,
  );
  const dormSignal = average(
    reviews.map((review) => (review.scores.dorms / 5) * 100),
    (college.subscores.campusActivity + college.subscores.affordabilityFit) / 2,
  );

  const weighted =
    college.subscores.studentSentiment * LOVE_WEIGHTS.studentSentiment +
    socialSignal * LOVE_WEIGHTS.social +
    dormSignal * LOVE_WEIGHTS.dorms;

  return clampScore(Math.round(weighted));
}

export function loveTier(score: number): "Strong" | "Mixed" | "Fragile" {
  if (score >= 78) return "Strong";
  if (score >= 62) return "Mixed";
  return "Fragile";
}

function average(values: number[], fallback: number): number {
  if (!values.length) return fallback;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, value));
}
