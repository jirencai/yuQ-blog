import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { EmptyState } from "@/components/site/empty-state";
import { groupPostsByYear } from "@/lib/posts/archive";
import { getAllPostsMeta } from "@/lib/posts/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { formatMonthDay } from "@/lib/site/date";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog",
  description: "Browse all published posts in yuQ Blog, including architecture notes and delivery updates.",
  path: "/blog"
});

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();
  const groups = groupPostsByYear(posts);

  return (
    <section className="space-y-10">
      <PageIntro countText={`共 ${posts.length} 篇`} description="写下来的东西，按时间排好。" title="文章" />

      {groups.length === 0 ? <EmptyState text="还没有文章。" /> : null}

      {groups.map((group) => (
        <section className="wide-bleed grid gap-3 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-6" key={group.year}>
          <h2 className="text-[30px] font-bold leading-none tracking-[0.04em] text-[color:var(--accent)] opacity-50 sm:pt-6 sm:text-[34px]">
            {group.year}
          </h2>
          <ul className="card divide-y divide-[color:var(--border)] px-5 sm:px-7">
            {group.posts.map((post) => (
              <li key={post.slug}>
                <Link className="group flex items-baseline gap-5 py-4 no-underline sm:gap-6" href={`/blog/${post.slug}`}>
                  <time className="w-14 shrink-0 text-sm tabular-nums text-[color:var(--muted)]" dateTime={post.date}>
                    {formatMonthDay(post.date)}
                  </time>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-bold leading-7 text-[color:var(--text)] transition-colors group-hover:text-[color:var(--accent)]">{post.title}</span>
                    {post.summary ? <span className="mt-0.5 line-clamp-1 text-sm leading-6 text-[color:var(--muted)]">{post.summary}</span> : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
