import Link from "next/link";
import { ReviewForm } from "@/components/review-form";

type ReviewPageProps = {
  searchParams: Promise<{ collegeId?: string }>;
};

export default async function ReviewPage({ searchParams }: ReviewPageProps) {
  const { collegeId } = await searchParams;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold text-[var(--ink-strong)]">Submit Verified Review</h1>
        <Link href="/" className="text-sm font-semibold text-[var(--accent)] hover:underline">
          Back to explorer
        </Link>
      </div>

      <section className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
        <p className="text-sm text-[var(--ink-muted)]">
          This demo accepts structured reviews with moderation. No anonymous accusation board.
        </p>
      </section>

      <ReviewForm initialCollegeId={collegeId ?? ""} />
    </main>
  );
}
