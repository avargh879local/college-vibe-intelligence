import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-[var(--ink-muted)]">404</p>
      <h1 className="text-4xl font-semibold text-[var(--ink-strong)]">College not found</h1>
      <p className="max-w-lg text-[var(--ink-muted)]">
        The profile you opened does not exist in this demo dataset yet.
      </p>
      <Link href="/" className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white hover:brightness-110">
        Go back
      </Link>
    </main>
  );
}
