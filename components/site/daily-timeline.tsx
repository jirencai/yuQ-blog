import Link from "next/link";
import type { DailyItem } from "@/lib/site/types";
import { EmptyState } from "@/components/site/empty-state";

type DailyTimelineProps = {
  items: DailyItem[];
  emptyText: string;
};

function formatDate(date: string): string {
  const parsed = new Date(`${date}T00:00:00Z`);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC"
  }).format(parsed);
}

export function DailyTimeline({ items, emptyText }: DailyTimelineProps) {
  if (items.length === 0) {
    return <EmptyState text={emptyText} />;
  }

  return (
    <ol className="space-y-3">
      {items.map((item) => (
        <li key={item.id} className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950/95 sm:p-5">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">{formatDate(item.date)}</p>
            <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">{item.title}</h3>
            <p className="text-sm leading-7 text-slate-700 dark:text-slate-300">{item.summary}</p>
            {item.href ? (
              <Link className="inline-flex text-sm font-medium no-underline hover:underline" href={item.href}>
                查看相关内容
              </Link>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
