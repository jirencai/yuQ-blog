import Link from "next/link";
import type { PostMeta } from "@/lib/posts/types";

type PostPaginationProps = {
  newer: PostMeta | null;
  older: PostMeta | null;
};

type PostNavLinkProps = {
  label: string;
  post: PostMeta;
  align: "left" | "right";
};

function PostNavLink({ label, post, align }: PostNavLinkProps) {
  return (
    <Link
      className={`group block h-full rounded-2xl bg-[color:var(--panel)] p-5 no-underline ring-1 ring-[color:var(--border)] transition-colors hover:bg-[color:var(--surface)] ${align === "right" ? "sm:text-right" : ""}`}
      href={`/blog/${post.slug}`}
    >
      <p className="text-sm text-[color:var(--sage)]">{label}</p>
      <p className="mt-1.5 font-bold leading-7 text-[color:var(--text)] transition-colors group-hover:text-[color:var(--accent)]">{post.title}</p>
    </Link>
  );
}

export function PostPagination({ newer, older }: PostPaginationProps) {
  if (!newer && !older) {
    return null;
  }

  return (
    <nav className="grid gap-4 sm:grid-cols-2">
      {newer ? <PostNavLink align="left" label="← 较新的一篇" post={newer} /> : <div className="hidden sm:block" />}
      {older ? <PostNavLink align="right" label="较早的一篇 →" post={older} /> : null}
    </nav>
  );
}
