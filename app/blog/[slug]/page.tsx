import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostContent } from "@/components/blog/post-content";
import { PostPagination } from "@/components/blog/post-pagination";
import { PostToc } from "@/components/blog/post-toc";
import { estimateReadingTimeMinutes, extractTocEntries } from "@/lib/posts/markdown";
import { getAdjacentPostsMeta, getAllPostSlugs, getPostBySlug } from "@/lib/posts/repository";
import { buildArticleMetadata } from "@/lib/seo/metadata";
import { formatLongDate } from "@/lib/site/date";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
      robots: {
        index: false,
        follow: false
      }
    };
  }

  return buildArticleMetadata({
    title: post.meta.title,
    description: post.meta.summary,
    path: `/blog/${post.meta.slug}`,
    publishedTime: post.meta.date,
    tags: post.meta.tags
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingTimeMinutes = estimateReadingTimeMinutes(post.content);
  const tocEntries = extractTocEntries(post.content);
  const { newer, older } = getAdjacentPostsMeta(post.meta.slug);

  return (
    <article className="space-y-10">
      <header className="space-y-5 sm:px-2">
        <p className="text-sm text-[color:var(--muted)]">
          <time dateTime={post.meta.date}>{formatLongDate(post.meta.date)}</time>
          <span aria-hidden> · </span>
          约 {readingTimeMinutes} 分钟读完
        </p>
        <h1 className="text-[28px] font-bold leading-snug tracking-[0.02em] text-[color:var(--text)] lg:text-[32px]">{post.meta.title}</h1>
        <div aria-hidden className="ink-divider" />
        {post.meta.summary ? <p className="text-base leading-8 text-[color:var(--muted)] sm:text-[17px]">{post.meta.summary}</p> : null}
        {post.meta.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {post.meta.tags.map((tag) => (
              <li className="chip" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div className="relative">
        <PostToc entries={tocEntries} />
        <div className="card overflow-hidden">
          {post.meta.coverImage ? (
            <Image
              alt={post.meta.coverAlt ?? `${post.meta.title} cover`}
              className="h-auto w-full object-cover"
              height={720}
              priority
              src={post.meta.coverImage}
              unoptimized
              width={1280}
            />
          ) : null}
          <div className="px-5 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
            <PostContent content={post.content} />
          </div>
        </div>
      </div>

      <PostPagination newer={newer} older={older} />

      <footer>
        <Link className="quiet-link" href="/blog">
          ← 回到文章列表
        </Link>
      </footer>
    </article>
  );
}
