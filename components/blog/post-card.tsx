import Link from "next/link";
import type { PostMeta } from "@/lib/posts/types";
import { formatShortDate } from "@/lib/site/date";

type PostCardProps = {
  post: PostMeta;
};

// One row per post, every row the same height: a one-line title, then two
// lines of "【2026-3-17】summary" (two lines are reserved even when shorter).
export function PostCard({ post }: PostCardProps) {
  return (
    <Link className="group block rounded-xl px-4 py-4 no-underline transition-colors hover:bg-[color:var(--panel)] sm:px-5 sm:py-5" href={`/blog/${post.slug}`}>
      <span className="block truncate text-[21px] font-bold leading-8 text-[color:var(--text)] transition-colors group-hover:text-[color:var(--accent)] sm:text-[22px]">
        {post.title}
      </span>
      <span className="mt-1.5 line-clamp-2 min-h-12 text-[15px] leading-6 text-[color:var(--muted)]">
        <time dateTime={post.date}>【{formatShortDate(post.date)}】</time>
        {post.summary}
      </span>
    </Link>
  );
}
