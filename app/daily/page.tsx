import type { Metadata } from "next";
import { DailyTimeline } from "@/components/site/daily-timeline";
import { PageIntro } from "@/components/site/page-intro";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { dailyItems } from "@/lib/site/content";

export const metadata: Metadata = buildPageMetadata({
  title: "日常生活",
  description: "记录近期生活片段、站点更新和日常观察。",
  path: "/daily"
});

export default function DailyPage() {
  return (
    <section className="space-y-10">
      <PageIntro
        countText={`${dailyItems.length} 条记录`}
        description="日子里的一些片段。"
        title="日常生活"
      />
      <div className="card p-6 sm:p-8">
        <DailyTimeline emptyText="暂时还没有日常记录。" items={dailyItems} />
      </div>
    </section>
  );
}
