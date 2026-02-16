import type { VibeSubscores } from "@/lib/types";

const WEIGHTS = {
  studentSentiment: 0.3,
  campusActivity: 0.2,
  safetyTrend: 0.2,
  outcomeValue: 0.15,
  affordabilityFit: 0.15,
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
