import Link from "next/link";
import { formatDate } from "@/lib/format";
import { getCollegeById, listPendingReviews } from "@/lib/repository";

export default function ModerationPage() {
  const pending = listPendingReviews();

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-[var(--ink-strong)]">Moderation Queue</h1>
        <Link href="/" className="text-sm font-semibold text-[var(--accent)] hover:underline">
          Back
        </Link>
      </div>

      <section className="rounded-3xl border border-[var(--card-border)] bg-white/85 p-5">
        <p className="text-sm text-[var(--ink-muted)]">
          Demo queue for trust workflow. In production, this would include reviewer actions, abuse rules, and audit logs.
        </p>
      </section>

      <section className="space-y-3">
        {pending.length ? (
          pending.map((review) => {
            const college = getCollegeById(review.collegeId);

            return (
              <article key={review.id} className="rounded-2xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-4 text-sm">
                <p className="font-semibold text-[var(--ink-strong)]">{review.authorAlias}</p>
                <p className="text-[var(--ink-muted)]">
                  {college?.name ?? review.collegeId} • {formatDate(review.createdAt)}
                </p>
                <p className="mt-2 text-[var(--ink-muted)]">{review.text}</p>
              </article>
            );
          })
        ) : (
          <p className="rounded-2xl border border-dashed border-[var(--card-border)] bg-white p-6 text-[var(--ink-muted)]">
            Queue is empty.
          </p>
        )}
      </section>
    </main>
  );
}
