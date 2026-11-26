import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FriendsGrid } from "@/components/site/friends-grid";
import { PageIntro } from "@/components/site/page-intro";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { friendLinks } from "@/lib/site/content";
import { isSectionVisible } from "@/lib/site/sections";

export const metadata: Metadata = isSectionVisible("/friends")
  ? buildPageMetadata({
      title: "好友链接",
      description: "整理我常访问和推荐的朋友站点。",
      path: "/friends"
    })
  : { title: "页面不存在", robots: { index: false, follow: false } };

export default function FriendsPage() {
  if (!isSectionVisible("/friends")) {
    notFound();
  }

  return (
    <section className="space-y-10">
      <PageIntro
        countText={`${friendLinks.length} 个站点`}
        description="常去串门的朋友们。"
        title="好友链接"
      />
      <FriendsGrid emptyText="暂时还没有可展示的友链。" friends={friendLinks} />
    </section>
  );
}
