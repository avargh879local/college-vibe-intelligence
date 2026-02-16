"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { colleges } from "@/data/seed-data";

type ReviewForm = {
  collegeId: string;
  authorAlias: string;
  graduationYear: string;
  text: string;
  academics: number;
  social: number;
  dorms: number;
  safety: number;
  career: number;
};

type ReviewFormProps = {
  initialCollegeId: string;
};

export function ReviewForm({ initialCollegeId }: ReviewFormProps) {
  const [form, setForm] = useState<ReviewForm>({
    collegeId: initialCollegeId,
    authorAlias: "",
    graduationYear: "",
    text: "",
    academics: 4,
    social: 4,
    dorms: 4,
    safety: 4,
    career: 4,
  });
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const selectedCollege = useMemo(
    () => colleges.find((college) => college.id === form.collegeId),
    [form.collegeId],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setResult(null);

    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        collegeId: form.collegeId,
        authorAlias: form.authorAlias,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : undefined,
        text: form.text,
        scores: {
          academics: form.academics,
          social: form.social,
          dorms: form.dorms,
          safety: form.safety,
          career: form.career,
        },
        verified: true,
      }),
    });

    if (!response.ok) {
      const payload = (await response.json()) as { error?: string };
      setResult(payload.error ?? "Failed to submit review.");
      setSaving(false);
      return;
    }

    setResult("Review submitted. It is now in moderation queue.");
    setSaving(false);
    setForm((current) => ({
      ...current,
      authorAlias: "",
      graduationYear: "",
      text: "",
    }));
  }

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-[var(--card-border)] bg-white/85 p-5">
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-[var(--ink-strong)]">College</span>
          <select
            required
            className="rounded-xl border border-[var(--card-border)] px-3 py-2"
            value={form.collegeId}
            onChange={(event) => setForm((current) => ({ ...current, collegeId: event.target.value }))}
          >
            <option value="">Select</option>
            {colleges.map((college) => (
              <option key={college.id} value={college.id}>
                {college.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span className="font-medium text-[var(--ink-strong)]">Alias</span>
            <input
              required
              value={form.authorAlias}
              onChange={(event) => setForm((current) => ({ ...current, authorAlias: event.target.value }))}
              className="rounded-xl border border-[var(--card-border)] px-3 py-2"
              placeholder="ex: CS24"
            />
          </label>

          <label className="grid gap-1 text-sm">
            <span className="font-medium text-[var(--ink-strong)]">Graduation Year (optional)</span>
            <input
              value={form.graduationYear}
              onChange={(event) => setForm((current) => ({ ...current, graduationYear: event.target.value }))}
              className="rounded-xl border border-[var(--card-border)] px-3 py-2"
              placeholder="2026"
            />
          </label>
        </div>

        <label className="grid gap-1 text-sm">
          <span className="font-medium text-[var(--ink-strong)]">Review text</span>
          <textarea
            required
            minLength={30}
            value={form.text}
            onChange={(event) => setForm((current) => ({ ...current, text: event.target.value }))}
            className="min-h-28 rounded-xl border border-[var(--card-border)] px-3 py-2"
            placeholder="What surprised you most about this college?"
          />
        </label>

        <div className="grid gap-3 md:grid-cols-5">
          <ScoreInput name="Academics" value={form.academics} onChange={(value) => setForm((c) => ({ ...c, academics: value }))} />
          <ScoreInput name="Social" value={form.social} onChange={(value) => setForm((c) => ({ ...c, social: value }))} />
          <ScoreInput name="Dorms" value={form.dorms} onChange={(value) => setForm((c) => ({ ...c, dorms: value }))} />
          <ScoreInput name="Safety" value={form.safety} onChange={(value) => setForm((c) => ({ ...c, safety: value }))} />
          <ScoreInput name="Career" value={form.career} onChange={(value) => setForm((c) => ({ ...c, career: value }))} />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-70"
        >
          {saving ? "Submitting..." : "Submit for moderation"}
        </button>

        {selectedCollege ? (
          <p className="text-sm text-[var(--ink-muted)]">Review target: {selectedCollege.name}</p>
        ) : null}

        {result ? <p className="text-sm font-medium text-[var(--ink-strong)]">{result}</p> : null}
      </form>

      <Link href="/moderation" className="text-sm font-semibold text-[var(--accent)] hover:underline">
        View moderation queue (demo admin)
      </Link>
    </>
  );
}

type ScoreInputProps = {
  name: string;
  value: number;
  onChange: (value: number) => void;
};

function ScoreInput({ name, value, onChange }: ScoreInputProps) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium text-[var(--ink-strong)]">{name}</span>
      <input
        type="number"
        min={1}
        max={5}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="rounded-xl border border-[var(--card-border)] px-3 py-2"
      />
    </label>
  );
}
