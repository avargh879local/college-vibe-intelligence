"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CollegeCard } from "@/components/college-card";
import { colleges } from "@/data/seed-data";
import { listStates, listVibeTags } from "@/lib/repository";

const states = listStates();
const vibeTags = listVibeTags();

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [tagFilter, setTagFilter] = useState("All");
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();

    return colleges.filter((college) => {
      if (stateFilter !== "All" && college.state !== stateFilter) return false;
      if (typeFilter !== "All" && college.schoolType !== typeFilter) return false;
      if (tagFilter !== "All" && !college.vibeTags.includes(tagFilter)) return false;

      if (!needle) return true;

      return [college.name, college.city, college.state, ...college.vibeTags]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [search, stateFilter, typeFilter, tagFilter]);

  const compareHref = `/compare?ids=${selected.join(",")}`;

  function toggleCompare(id: string) {
    setSelected((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      if (current.length >= 5) {
        return current;
      }

      return [...current, id];
    });
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 md:px-8">
      <section className="hero-panel rounded-3xl border border-[var(--card-border)] p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-[2fr_1fr] md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">Idea 2 Demo</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-[var(--ink-strong)] md:text-5xl">
              College Vibe Intelligence
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              Decision engine for students: source-backed college profiles, vibe score breakdowns, and clean side-by-side comparison.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-[var(--chip-bg)] px-3 py-1.5 text-sm font-medium text-[var(--chip-ink)]">
                Source badges + update dates
              </span>
              <span className="rounded-full bg-[var(--chip-bg)] px-3 py-1.5 text-sm font-medium text-[var(--chip-ink)]">
                No anonymous rumor board
              </span>
              <span className="rounded-full bg-[var(--chip-bg)] px-3 py-1.5 text-sm font-medium text-[var(--chip-ink)]">
                Verified student reviews
              </span>
              <span className="rounded-full bg-[var(--chip-bg)] px-3 py-1.5 text-sm font-medium text-[var(--chip-ink)]">
                Vibe Score + Love Score
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--card-border)] bg-white/80 p-4">
            <p className="text-sm font-semibold text-[var(--ink-strong)]">Compare basket</p>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">Select up to 5 colleges.</p>
            <p className="mt-4 text-3xl font-semibold text-[var(--ink-strong)]">{selected.length}/5</p>
            <Link
              href={compareHref}
              className={`mt-4 inline-flex rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected.length >= 2
                  ? "bg-[var(--accent)] text-white hover:brightness-110"
                  : "cursor-not-allowed bg-zinc-300 text-zinc-500"
              }`}
              onClick={(event) => {
                if (selected.length < 2) event.preventDefault();
              }}
            >
              Compare selected
            </Link>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-4 md:p-5">
        <div className="grid gap-3 md:grid-cols-4">
          <input
            className="rounded-2xl border border-[var(--card-border)] bg-white px-4 py-2.5 text-sm text-[var(--ink-strong)] outline-none ring-[var(--accent)] focus:ring-2"
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search school, city, or vibe"
          />

          <select
            className="rounded-2xl border border-[var(--card-border)] bg-white px-3 py-2.5 text-sm text-[var(--ink-strong)] outline-none ring-[var(--accent)] focus:ring-2"
            value={stateFilter}
            onChange={(event) => setStateFilter(event.target.value)}
          >
            <option>All</option>
            {states.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>

          <select
            className="rounded-2xl border border-[var(--card-border)] bg-white px-3 py-2.5 text-sm text-[var(--ink-strong)] outline-none ring-[var(--accent)] focus:ring-2"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option>All</option>
            <option>Public</option>
            <option>Private</option>
          </select>

          <select
            className="rounded-2xl border border-[var(--card-border)] bg-white px-3 py-2.5 text-sm text-[var(--ink-strong)] outline-none ring-[var(--accent)] focus:ring-2"
            value={tagFilter}
            onChange={(event) => setTagFilter(event.target.value)}
          >
            <option>All</option>
            {vibeTags.map((tag) => (
              <option key={tag}>{tag}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.length > 0 ? (
          filtered.map((college) => (
            <CollegeCard
              key={college.id}
              college={college}
              selected={selected.includes(college.id)}
              onToggleCompare={toggleCompare}
            />
          ))
        ) : (
          <p className="rounded-2xl border border-dashed border-[var(--card-border)] bg-white p-6 text-[var(--ink-muted)]">
            No colleges match this filter yet. Try loosening one filter.
          </p>
        )}
      </section>

      <section className="rounded-3xl border border-[var(--card-border)] bg-[var(--panel-bg)] p-5">
        <h2 className="text-2xl font-semibold text-[var(--ink-strong)]">How the scores work</h2>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          <strong className="text-[var(--ink-strong)]">Vibe Score</strong> measures overall fit using five weighted signals:
          sentiment, activity, safety trend, outcomes, and affordability fit.
        </p>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          <strong className="text-[var(--ink-strong)]">Love Score</strong> measures emotional day-to-day fit using sentiment,
          social-life signals, and dorm/housing experience.
        </p>
        <p className="mt-2 text-xs text-[var(--ink-muted)]">
          Scores are directional signals, not guarantees. Use them with source links and your personal preferences.
        </p>
      </section>
    </main>
  );
}
