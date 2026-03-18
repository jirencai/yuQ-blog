import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { PortalGrid } from "@/components/site/portal-grid";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { portalLinks } from "@/lib/site/content";

export const metadata: Metadata = buildPageMetadata({
  title: "传送门",
  description: "站内重点入口与常用外部工具导航。",
  path: "/portal"
});

export default function PortalPage() {
  return (
    <section className="space-y-7 sm:space-y-8">
      <PageIntro
        countText={`${portalLinks.length} 个入口`}
        description="集中放置站内高频页面和外部常用工具，减少重复查找成本。"
        kicker="Portal"
        title="传送门"
      />
      <PortalGrid emptyText="暂时还没有可展示的传送门入口。" links={portalLinks} />
    </section>
  );
}
