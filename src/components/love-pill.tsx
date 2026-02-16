import { loveTier } from "@/lib/scoring";

type LovePillProps = {
  score: number;
};

export function LovePill({ score }: LovePillProps) {
  const tier = loveTier(score);

  const tone =
    tier === "Strong"
      ? "bg-fuchsia-200 text-fuchsia-950"
      : tier === "Mixed"
        ? "bg-orange-200 text-orange-950"
        : "bg-zinc-300 text-zinc-800";

  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${tone}`}>
      <span>{score}</span>
      <span className="text-xs uppercase tracking-wide">{tier}</span>
    </span>
  );
}
