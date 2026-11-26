"use client";

import { useEffect, useState } from "react";
import type { TocEntry } from "@/lib/posts/markdown";

type PostTocRailProps = {
  entries: TocEntry[];
  indentChildren: boolean;
};

// A heading counts as the current section once its top passes this fraction
// of the viewport height.
const ACTIVE_PIVOT = 0.22;

export function PostTocRail({ entries, indentChildren }: PostTocRailProps) {
  const [activeId, setActiveId] = useState(entries[0]?.id);

  useEffect(() => {
    let ticking = false;

    const computeActiveHeading = () => {
      const pivot = window.innerHeight * ACTIVE_PIVOT;
      let nextId = entries[0]?.id;

      for (const entry of entries) {
        const heading = document.getElementById(entry.id);
        if (heading && heading.getBoundingClientRect().top <= pivot) {
          nextId = entry.id;
        }
      }

      setActiveId(nextId);
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(computeActiveHeading);
    };

    computeActiveHeading();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [entries]);

  return (
    <aside aria-label="On this page" className="absolute left-full top-0 ml-8 hidden h-full w-60 toc:block">
      <nav className="sticky top-24 flex flex-col gap-0.5">
        {entries.map((entry) => {
          const isChild = indentChildren && entry.level === 3;
          const isActive = entry.id === activeId;

          return (
            <a
              aria-current={isActive ? "location" : undefined}
              className={[
                "block truncate rounded-lg px-1.5 py-1.5 text-sm leading-snug no-underline transition-colors hover:text-[color:var(--text)] hover:no-underline",
                isChild ? "pl-4 font-medium" : "font-semibold",
                isActive
                  ? "font-bold text-[color:var(--text)]"
                  : isChild
                    ? "text-[color:var(--muted)] opacity-75"
                    : "text-[color:var(--muted)]"
              ].join(" ")}
              href={`#${entry.id}`}
              key={entry.id}
              title={entry.text}
            >
              {entry.text}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
