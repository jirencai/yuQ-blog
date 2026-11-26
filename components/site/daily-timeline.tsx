import Link from "next/link";
import type { DailyItem } from "@/lib/site/types";
import { EmptyState } from "@/components/site/empty-state";
import { formatLongDate } from "@/lib/site/date";

type DailyTimelineProps = {
  items: DailyItem[];
  emptyText: string;
};

// A thin line down the left with a hollow dot per day, like entries in a diary.
export function DailyTimeline({ items, emptyText }: DailyTimelineProps) {
  if (items.length === 0) {
    return <EmptyState text={emptyText} />;
  }

  return (
    <ol className="ml-1 space-y-9 border-l border-[color:var(--border)]">
      {items.map((item) => (
        <li key={item.id} className="relative pl-7">
          <span
            aria-hidden="true"
            className="absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full border border-[color:var(--accent)] bg-[color:var(--bg)]"
          />
          <time className="text-sm text-[color:var(--muted)]" dateTime={item.date}>
            {formatLongDate(item.date)}
          </time>
          <h3 className="mt-1 text-lg font-semibold leading-snug text-[color:var(--text)]">{item.title}</h3>
          <p className="mt-1.5 text-[15px] leading-7 text-[color:var(--muted)]">{item.summary}</p>
          {item.href ? (
            <Link className="quiet-link mt-2 inline-block" href={item.href}>
              去看那篇文章 →
            </Link>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
