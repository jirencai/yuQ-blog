import type { Metadata } from "next";
import { FriendsGrid } from "@/components/site/friends-grid";
import { PageIntro } from "@/components/site/page-intro";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { friendLinks } from "@/lib/site/content";

export const metadata: Metadata = buildPageMetadata({
  title: "好友链接",
  description: "整理我常访问和推荐的朋友站点。",
  path: "/friends"
});

export default function FriendsPage() {
  return (
    <section className="space-y-7 sm:space-y-8">
      <PageIntro
        countText={`${friendLinks.length} 个站点`}
        description="以下站点按卡片形式整理，便于快速访问和长期维护。"
        kicker="Friends"
        title="好友链接"
      />
      <FriendsGrid emptyText="暂时还没有可展示的友链。" friends={friendLinks} />
    </section>
  );
}
