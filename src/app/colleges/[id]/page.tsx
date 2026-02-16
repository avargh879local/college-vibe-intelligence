import Link from "next/link";
import { notFound } from "next/navigation";
import { ChatterMarquee } from "@/components/chatter-marquee";
import { LovePill } from "@/components/love-pill";
import { ScorePill } from "@/components/score-pill";
import { calculateLoveScore, calculateVibeScore } from "@/lib/scoring";
import { formatCurrency, formatDate, formatNumber, formatPercent } from "@/lib/format";
import { getCollegeById, listChatter, listReviews } from "@/lib/repository";

type CollegeDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CollegeDetailPage({ params }: CollegeDetailPageProps) {
  const { id } = await params;
  const college = getCollegeById(id);

  if (!college) {
    notFound();
  }

  const score = calculateVibeScore(college.subscores);
  const reviews = listReviews(college.id, "approved");
  const chatter = listChatter(college.id, 8);
  const loveScore = calculateLoveScore(college, reviews);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:px-8">
      <Link href="/" className="text-sm font-semibold text-[var(--accent)] hover:underline">
        ← Back to college explorer
      </Link>

      <section className="hero-panel rounded-3xl border border-[var(--card-border)] p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
              {college.schoolType} • {college.city}, {college.state}
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[var(--ink-strong)] md:text-4xl">{college.name}</h1>
            <p className="mt-3 max-w-3xl text-base text-[var(--ink-muted)]">{college.oneLineEnvironment}</p>
          </div>
          <div className="rounded-2xl border border-[var(--card-border)] bg-white/85 p-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--ink-muted)]">Vibe + Love Scores</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <ScorePill score={score} />
              <LovePill score={loveScore} />
            </div>
            <p className="mt-3 text-xs text-[var(--ink-muted)]">
              Confidence {Math.round(college.confidence * 100)}% • Updated {formatDate(college.lastUpdated)}
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Tuition (in-state)" value={formatCurrency(college.tuitionInState)} />
        <MetricCard label="Acceptance Rate" value={formatPercent(college.acceptanceRatePct)} />
        <MetricCard label="Graduation Rate" value={formatPercent(college.graduationRatePct)} />
        <MetricCard label="Median Earnings (10Y)" value={formatCurrency(college.medianEarnings10yr)} />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ink-strong)]">What Vibe Score Means</h2>
          <p className="mt-3 text-sm text-[var(--ink-muted)]">
            Vibe Score is a 0-100 campus fit signal, not a popularity contest. It blends structured student sentiment, activity level,
            safety trend, outcomes, and affordability fit.
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--ink-muted)]">
            <li>
              <strong className="text-[var(--ink-strong)]">Student Sentiment (30%):</strong> structured review tone and consistency
            </li>
            <li>
              <strong className="text-[var(--ink-strong)]">Campus Activity (20%):</strong> event and org momentum
            </li>
            <li>
              <strong className="text-[var(--ink-strong)]">Safety Trend (20%):</strong> normalized incident trend
            </li>
            <li>
              <strong className="text-[var(--ink-strong)]">Outcome Value (15%):</strong> graduation plus 10-year earnings
            </li>
            <li>
              <strong className="text-[var(--ink-strong)]">Affordability Fit (15%):</strong> cost pressure vs outcomes
            </li>
          </ul>
          <p className="mt-3 text-sm text-[var(--ink-muted)]">
            <strong className="text-[var(--ink-strong)]">Love Score ({loveScore})</strong> focuses on day-to-day emotional fit: social
            life, dorm/housing comfort, and student sentiment.
          </p>
        </article>

        <article className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ink-strong)]">Reality vs Brochure</h2>
          <p className="mt-3 text-sm text-[var(--ink-muted)]">
            <strong className="text-[var(--ink-strong)]">Brochure:</strong> {college.realityVsBrochure.brochure}
          </p>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            <strong className="text-[var(--ink-strong)]">Reality:</strong> {college.realityVsBrochure.reality}
          </p>
          <div className="mt-4 grid gap-2 text-sm text-[var(--ink-muted)]">
            <p>
              <strong className="text-[var(--ink-strong)]">Bullying/Hazing note:</strong> {college.bullyingHistoryNote}
            </p>
            <p>
              <strong className="text-[var(--ink-strong)]">Politics snapshot:</strong> {college.politicsSnapshot}
            </p>
            <p>
              <strong className="text-[var(--ink-strong)]">Dating scene:</strong> {college.datingSceneSnapshot}
            </p>
          </div>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ink-strong)]">Outcome + Environment Snapshot</h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--ink-muted)]">
            <li>
              <strong className="text-[var(--ink-strong)]">Undergrads:</strong> {formatNumber(college.undergrads)}
            </li>
            <li>
              <strong className="text-[var(--ink-strong)]">Safety incidents / 1,000:</strong>{" "}
              {college.safetyIncidentsPer1000.toFixed(1)}
            </li>
            <li>
              <strong className="text-[var(--ink-strong)]">History:</strong> {college.historyHighlight}
            </li>
          </ul>
          <h3 className="mt-4 text-sm font-semibold uppercase tracking-wider text-[var(--ink-muted)]">Placement Highlights</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {college.placementHighlights.map((item) => (
              <span key={item} className="rounded-full bg-[var(--chip-bg)] px-3 py-1 text-xs font-medium text-[var(--chip-ink)]">
                {item}
              </span>
            ))}
          </div>
        </article>

        <article className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
          <h2 className="text-lg font-semibold text-[var(--ink-strong)]">Campus Chatter (Forums + Reddit)</h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Live-feel stream of what students are discussing right now. Hover to pause the scroll.
          </p>
          <div className="mt-4">
            <ChatterMarquee items={chatter} />
          </div>
          <p className="mt-3 text-xs text-[var(--ink-muted)]">
            Chatter cards are context signals, not verified facts. Always cross-check with official sources.
          </p>
        </article>
      </section>

      <section className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
        <h2 className="text-lg font-semibold text-[var(--ink-strong)]">Campus Pulse</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--ink-muted)]">
          {college.campusPulse.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
        <h2 className="text-lg font-semibold text-[var(--ink-strong)]">Student Reviews (Verified Only)</h2>
        <div className="mt-4 space-y-3">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <article key={review.id} className="rounded-2xl border border-[var(--card-border)] bg-white/80 p-4 text-sm text-[var(--ink-muted)]">
                <p className="font-semibold text-[var(--ink-strong)]">{review.authorAlias}</p>
                <p className="text-xs">{formatDate(review.createdAt)}</p>
                <p className="mt-2">{review.text}</p>
              </article>
            ))
          ) : (
            <p className="text-sm text-[var(--ink-muted)]">No approved reviews yet.</p>
          )}
        </div>
        <div className="mt-4">
          <Link
            href={`/review?collegeId=${college.id}`}
            className="inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
          >
            Submit verified review
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
        <h2 className="text-lg font-semibold text-[var(--ink-strong)]">Source Trail</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {college.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[var(--accent)] hover:underline"
              >
                {source.label}
              </a>
              <span className="ml-2 text-[var(--ink-muted)]">Updated {formatDate(source.updatedAt)}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

type MetricCardProps = {
  label: string;
  value: string;
};

function MetricCard({ label, value }: MetricCardProps) {
  return (
    <article className="rounded-2xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-4">
      <p className="text-xs uppercase tracking-widest text-[var(--ink-muted)]">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-[var(--ink-strong)]">{value}</p>
    </article>
  );
}
