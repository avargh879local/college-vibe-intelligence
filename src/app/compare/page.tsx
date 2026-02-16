import Link from "next/link";
import { calculateVibeScore } from "@/lib/scoring";
import { formatCurrency, formatPercent } from "@/lib/format";
import { getCompareColleges } from "@/lib/repository";

type ComparePageProps = {
  searchParams: Promise<{ ids?: string }>;
};

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const { ids } = await searchParams;
  const collegeIds = (ids ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 5);

  const selected = getCompareColleges(collegeIds);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold text-[var(--ink-strong)]">Compare Colleges</h1>
        <Link href="/" className="rounded-full border border-[var(--card-border)] px-4 py-2 text-sm font-semibold text-[var(--ink-strong)] hover:bg-white">
          Back to explorer
        </Link>
      </div>

      {selected.length >= 2 ? (
        <section className="overflow-x-auto rounded-3xl border border-[var(--card-border)] bg-white/90">
          <table className="min-w-[880px] w-full border-collapse text-left text-sm">
            <thead className="bg-[var(--panel-bg)]">
              <tr>
                <th className="p-4 font-semibold text-[var(--ink-strong)]">Metric</th>
                {selected.map((college) => (
                  <th key={college.id} className="p-4 font-semibold text-[var(--ink-strong)]">
                    {college.name}
                    <span className="mt-1 block text-xs font-normal text-[var(--ink-muted)]">
                      {college.city}, {college.state}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Row label="Vibe Score" values={selected.map((college) => `${calculateVibeScore(college.subscores)}`)} />
              <Row label="School Type" values={selected.map((college) => college.schoolType)} />
              <Row label="Tuition (in-state)" values={selected.map((college) => formatCurrency(college.tuitionInState))} />
              <Row label="Acceptance Rate" values={selected.map((college) => formatPercent(college.acceptanceRatePct))} />
              <Row label="Graduation Rate" values={selected.map((college) => formatPercent(college.graduationRatePct))} />
              <Row label="10Y Earnings" values={selected.map((college) => formatCurrency(college.medianEarnings10yr))} />
              <Row
                label="Safety incidents / 1,000"
                values={selected.map((college) => college.safetyIncidentsPer1000.toFixed(1))}
              />
              <Row
                label="Top strengths"
                values={selected.map((college) => college.vibeTags.slice(0, 3).join(" • "))}
              />
              <Row
                label="One-line vibe"
                values={selected.map((college) => college.oneLineEnvironment)}
              />
            </tbody>
          </table>
        </section>
      ) : (
        <section className="rounded-3xl border border-dashed border-[var(--card-border)] bg-white p-8 text-center text-[var(--ink-muted)]">
          Pick at least two colleges on the explorer page to compare.
        </section>
      )}
    </main>
  );
}

type RowProps = {
  label: string;
  values: string[];
};

function Row({ label, values }: RowProps) {
  return (
    <tr className="border-t border-[var(--card-border)] align-top">
      <th className="p-4 font-semibold text-[var(--ink-strong)]">{label}</th>
      {values.map((value, index) => (
        <td key={`${label}-${index}`} className="p-4 text-[var(--ink-muted)]">
          {value}
        </td>
      ))}
    </tr>
  );
}
