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
    <section className="space-y-7 sm:space-y-8">
      <PageIntro
        countText={`${dailyItems.length} 条记录`}
        description="这里会持续更新最近的生活动态、过程思考和小结。"
        kicker="Daily"
        title="日常生活"
      />
      <DailyTimeline emptyText="暂时还没有日常记录。" items={dailyItems} />
    </section>
  );
}
