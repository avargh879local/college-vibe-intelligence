import { formatDate } from "@/lib/format";
import type { ChatterItem } from "@/lib/types";

type ChatterMarqueeProps = {
  items: ChatterItem[];
};

export function ChatterMarquee({ items }: ChatterMarqueeProps) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--card-border)] bg-white/70 p-4 text-sm text-[var(--ink-muted)]">
        No recent chatter captured yet.
      </div>
    );
  }

  const looped = [...items, ...items];

  return (
    <div className="overflow-hidden">
      <div className="chatter-track flex gap-3">
        {looped.map((item, index) => (
          <article
            key={`${item.id}-${index}`}
            className="w-[320px] shrink-0 rounded-2xl border border-[var(--card-border)] bg-white/90 p-3 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)] hover:underline"
              >
                {item.source}
              </a>
              <span className="text-xs text-[var(--ink-muted)]">{formatDate(item.postedAt)}</span>
            </div>

            <p className="clamp-4 mt-2 text-sm text-[var(--ink-muted)]">{item.text}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.topics.map((topic) => (
                <span key={`${item.id}-${topic}`} className="rounded-full bg-[var(--chip-bg)] px-2 py-0.5 text-xs text-[var(--chip-ink)]">
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span>by {item.authorAlias}</span>
              {typeof item.upvotes === "number" ? <span>▲ {item.upvotes}</span> : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
