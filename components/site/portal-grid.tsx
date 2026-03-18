import Link from "next/link";
import type { PortalLink } from "@/lib/site/types";
import { EmptyState } from "@/components/site/empty-state";

type PortalGridProps = {
  links: PortalLink[];
  emptyText: string;
};

type PortalGroup = {
  name: string;
  items: PortalLink[];
};

function groupPortalLinks(links: PortalLink[]): PortalGroup[] {
  const grouped = new Map<string, PortalLink[]>();

  for (const link of links) {
    const groupName = link.group ?? "其他";
    const existing = grouped.get(groupName) ?? [];
    existing.push(link);
    grouped.set(groupName, existing);
  }

  return Array.from(grouped.entries()).map(([name, items]) => ({ name, items }));
}

function PortalCard({ link }: { link: PortalLink }) {
  if (link.kind === "internal") {
    return (
      <Link className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 no-underline shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/95 dark:hover:border-sky-600" href={link.url}>
        <p className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">{link.name}</p>
        {link.description ? <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{link.description}</p> : null}
      </Link>
    );
  }

  return (
    <a
      className="rounded-2xl border border-slate-200/90 bg-white/95 p-4 no-underline shadow-sm transition hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-950/95 dark:hover:border-sky-600"
      href={link.url}
      rel="noreferrer noopener"
      target="_blank"
    >
      <p className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">{link.name}</p>
      {link.description ? <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">{link.description}</p> : null}
    </a>
  );
}

export function PortalGrid({ links, emptyText }: PortalGridProps) {
  if (links.length === 0) {
    return <EmptyState text={emptyText} />;
  }

  const groups = groupPortalLinks(links);

  return (
    <div className="space-y-6">
      {groups.map((group) => (
        <section key={group.name} className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">{group.name}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((link) => (
              <PortalCard key={link.id} link={link} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
