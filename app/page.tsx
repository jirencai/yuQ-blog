import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PostList } from "@/components/blog/post-list";
import { getRecentPostsMeta } from "@/lib/posts/repository";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { dailyItems, profile } from "@/lib/site/content";
import { DailyTimeline } from "@/components/site/daily-timeline";

export const metadata: Metadata = buildPageMetadata({
  description: "Read the latest notes, ideas, and practical writing updates from yuQ Blog.",
  path: "/"
});

export default function HomePage() {
  const recentPosts = getRecentPostsMeta(3);
  const featuredDailyItems = dailyItems.slice(0, 4);

  return (
    <section className="space-y-10 sm:space-y-12">
      <div className="hero-panel space-y-7">
        <div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-start">
          <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white/75 p-4 dark:border-slate-700/80 dark:bg-slate-900/60">
            <Image
              alt={profile.avatarAlt}
              className="mx-auto h-32 w-32 rounded-full border border-slate-200/90 object-cover shadow-sm dark:border-slate-700/80"
              height={128}
              src={profile.avatar}
              width={128}
            />
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">联系方式</p>
              <ul className="space-y-2">
                {profile.contacts.map((contact) => {
                  const isExternal = /^https?:\/\//.test(contact.href);
                  return (
                    <li key={contact.id}>
                      <a
                        className="inline-flex text-sm text-slate-700 no-underline hover:underline dark:text-slate-300"
                        href={contact.href}
                        rel={isExternal ? "noreferrer noopener" : undefined}
                        target={isExternal ? "_blank" : undefined}
                      >
                        {contact.label}: {contact.value}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <p className="kicker">个人简介</p>
            <h1 className="section-title max-w-3xl">{profile.name}</h1>
            <p className="text-lg leading-8 text-slate-800 dark:text-slate-200">{profile.tagline}</p>
            <p className="section-subtitle max-w-3xl">{profile.bio}</p>
            <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">{profile.details}</p>
            <div className="ink-divider" />
            <div className="flex flex-wrap gap-3 sm:gap-4">
              {profile.cta.map((action) => (
                <Link className="brand-button" href={action.href} key={action.id}>
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-2">
            <p className="kicker">最新文章</p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">最近更新</h2>
          </div>
          <Link className="brand-button text-sm" href="/blog">
            查看全部文章
          </Link>
        </div>
        <PostList posts={recentPosts} emptyText="文章正在准备中。" />
      </div>

      <div className="space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-2">
            <p className="kicker">日常生活</p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">近期记录</h2>
          </div>
          <Link className="brand-button text-sm" href="/daily">
            查看完整时间线
          </Link>
        </div>
        <DailyTimeline emptyText="日常记录正在整理中。" items={featuredDailyItems} />
      </div>
    </section>
  );
}
