"use client";

import Link from "next/link";
import { calculateVibeScore } from "@/lib/scoring";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import type { College } from "@/lib/types";
import { ScorePill } from "@/components/score-pill";

type CollegeCardProps = {
  college: College;
  selected: boolean;
  onToggleCompare: (id: string) => void;
};

export function CollegeCard({ college, selected, onToggleCompare }: CollegeCardProps) {
  const vibeScore = calculateVibeScore(college.subscores);

  return (
    <article className="card-glow flex h-full flex-col gap-4 rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            {college.schoolType} • {college.city}, {college.state}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[var(--ink-strong)]">{college.name}</h2>
        </div>
        <ScorePill score={vibeScore} />
      </div>

      <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{college.vibeSummary}</p>

      <ul className="grid grid-cols-2 gap-2 text-sm">
        <li className="rounded-xl bg-white/70 p-2">
          <span className="block text-xs uppercase tracking-wide text-[var(--ink-muted)]">Tuition (in-state)</span>
          <strong className="text-[var(--ink-strong)]">{formatCurrency(college.tuitionInState)}</strong>
        </li>
        <li className="rounded-xl bg-white/70 p-2">
          <span className="block text-xs uppercase tracking-wide text-[var(--ink-muted)]">Grad Rate</span>
          <strong className="text-[var(--ink-strong)]">{formatPercent(college.graduationRatePct)}</strong>
        </li>
        <li className="rounded-xl bg-white/70 p-2">
          <span className="block text-xs uppercase tracking-wide text-[var(--ink-muted)]">Undergrads</span>
          <strong className="text-[var(--ink-strong)]">{formatNumber(college.undergrads)}</strong>
        </li>
        <li className="rounded-xl bg-white/70 p-2">
          <span className="block text-xs uppercase tracking-wide text-[var(--ink-muted)]">10Y Earnings</span>
          <strong className="text-[var(--ink-strong)]">{formatCurrency(college.medianEarnings10yr)}</strong>
        </li>
      </ul>

      <div className="mt-auto flex flex-wrap gap-2">
        {college.vibeTags.map((tag) => (
          <span key={tag} className="rounded-full bg-[var(--chip-bg)] px-2.5 py-1 text-xs font-medium text-[var(--chip-ink)]">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onToggleCompare(college.id)}
          className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
            selected
              ? "border-[var(--accent)] bg-[var(--accent)] text-white"
              : "border-[var(--card-border)] bg-white text-[var(--ink-strong)] hover:border-[var(--accent)]"
          }`}
        >
          {selected ? "Selected" : "Add to compare"}
        </button>

        <Link
          href={`/colleges/${college.id}`}
          className="rounded-full border border-[var(--ink-strong)] px-3 py-1.5 text-sm font-semibold text-[var(--ink-strong)] hover:bg-[var(--ink-strong)] hover:text-white"
        >
          Open profile
        </Link>
      </div>
    </article>
  );
}
