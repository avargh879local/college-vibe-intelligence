import { scoreToTier } from "@/lib/scoring";

type ScorePillProps = {
  score: number;
};

export function ScorePill({ score }: ScorePillProps) {
  const tier = scoreToTier(score);

  const tone =
    tier === "High"
      ? "bg-emerald-200 text-emerald-900"
      : tier === "Medium"
        ? "bg-amber-200 text-amber-950"
        : "bg-rose-200 text-rose-900";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${tone}`}
      aria-label={`Vibe score ${score} tier ${tier}`}
    >
      <span>{score}</span>
      <span className="text-xs uppercase tracking-wide">{tier}</span>
    </span>
  );
}
