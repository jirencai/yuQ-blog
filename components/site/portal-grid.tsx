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

const portalCardClass =
  "card card-hover group block h-full p-5 no-underline";

function PortalCardBody({ link }: { link: PortalLink }) {
  return (
    <>
      <p className="text-base font-semibold text-[color:var(--text)] transition-colors group-hover:text-[color:var(--accent)]">
        {link.name}
        {link.kind === "external" ? <span className="ml-1 text-xs text-[color:var(--muted)]">↗</span> : null}
      </p>
      {link.description ? <p className="mt-1.5 text-sm leading-6 text-[color:var(--muted)]">{link.description}</p> : null}
    </>
  );
}

function PortalCard({ link }: { link: PortalLink }) {
  if (link.kind === "internal") {
    return (
      <Link className={portalCardClass} href={link.url}>
        <PortalCardBody link={link} />
      </Link>
    );
  }

  return (
    <a className={portalCardClass} href={link.url} rel="noreferrer noopener" target="_blank">
      <PortalCardBody link={link} />
    </a>
  );
}

export function PortalGrid({ links, emptyText }: PortalGridProps) {
  if (links.length === 0) {
    return <EmptyState text={emptyText} />;
  }

  const groups = groupPortalLinks(links);

  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.name} className="space-y-4">
          <h2 className="kicker">{group.name}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {group.items.map((link) => (
              <PortalCard key={link.id} link={link} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
