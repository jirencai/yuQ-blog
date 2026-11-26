import { PostTocRail } from "@/components/blog/post-toc-rail";
import { selectTocEntries, type TocEntry } from "@/lib/posts/markdown";

type PostTocProps = {
  entries: TocEntry[];
};

// Two presentations of one list: a collapsible block above the article on
// narrower screens, and a sticky rail in the right margin once the margin can
// hold it (the `toc` breakpoint). The reading column stays centred either way.
// Must be rendered inside a `relative` wrapper around the article panel.
export function PostToc({ entries }: PostTocProps) {
  const visibleEntries = selectTocEntries(entries);

  if (visibleEntries.length === 0) {
    return null;
  }

  // When every entry is an h3 there is no parent level to indent under.
  const indentChildren = visibleEntries.some((entry) => entry.level === 2);

  return (
    <>
      <details className="page-panel mb-6 !py-4 toc:hidden">
        <summary className="cursor-pointer text-sm font-semibold text-[color:var(--text)]">On this page</summary>
        <ul className="mt-3 space-y-1.5">
          {visibleEntries.map((entry) => (
            <li key={entry.id} className={indentChildren && entry.level === 3 ? "pl-4" : ""}>
              <a className="text-sm text-[color:var(--muted)] no-underline hover:text-[color:var(--text)] hover:no-underline" href={`#${entry.id}`}>
                {entry.text}
              </a>
            </li>
          ))}
        </ul>
      </details>

      <PostTocRail entries={visibleEntries} indentChildren={indentChildren} />
    </>
  );
}
