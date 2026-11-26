import type { Metadata } from "next";
import { PostList } from "@/components/blog/post-list";
import { DailyTimeline } from "@/components/site/daily-timeline";
import { HomeGreetingDate, HomeGreetingWord } from "@/components/site/home-greeting";
import { SectionHeading } from "@/components/site/section-heading";
import { getAllPostsMeta, getRecentPostsMeta } from "@/lib/posts/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { dailyItems, profile } from "@/lib/site/content";

export const metadata: Metadata = buildPageMetadata({
  description: "Read the latest notes, ideas, and practical writing updates from yuQ Blog.",
  path: "/"
});

// Kept to two sections on purpose. The profile block
// (components/site/profile-intro.tsx) is hidden for now.
export default function HomePage() {
  const recentPosts = getRecentPostsMeta(3);
  const postCount = getAllPostsMeta().length;
  const featuredDailyItems = dailyItems.slice(0, 5);

  return (
    <section className="space-y-16 sm:space-y-20">
      <header className="space-y-4">
        <p className="kicker">
          <HomeGreetingDate />
        </p>
        <h1 className="text-[30px] font-bold leading-snug tracking-[0.02em] text-[color:var(--text)] sm:text-[36px]">
          <HomeGreetingWord />，这里是 {profile.name} 的小站
        </h1>
        <div aria-hidden="true" className="ink-divider" />
        <p className="section-subtitle">{profile.tagline}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <span className="chip">已写 {postCount} 篇</span>
          <span className="chip">记下 {dailyItems.length} 条日常</span>
        </div>
      </header>

      <div>
        <SectionHeading href="/blog" linkText="全部文章" title="最近写的" />
        <div className="wide-bleed">
          <PostList emptyText="文章正在准备中。" posts={recentPosts} />
        </div>
      </div>

      <div>
        <SectionHeading href="/daily" linkText="更多日常" title="近来日常" />
        <div className="card wide-bleed p-6 sm:p-8">
          <DailyTimeline emptyText="日常记录正在整理中。" items={featuredDailyItems} />
        </div>
      </div>
    </section>
  );
}
