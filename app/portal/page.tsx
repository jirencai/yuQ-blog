import type { Metadata } from "next";
import { PageIntro } from "@/components/site/page-intro";
import { PortalGrid } from "@/components/site/portal-grid";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { portalLinks } from "@/lib/site/content";
import { isSectionVisible } from "@/lib/site/sections";

export const metadata: Metadata = buildPageMetadata({
  title: "传送门",
  description: "站内重点入口与常用外部工具导航。",
  path: "/portal"
});

export default function PortalPage() {
  const links = portalLinks.filter((link) => link.kind === "external" || isSectionVisible(link.url));

  return (
    <section className="space-y-10">
      <PageIntro
        countText={`${links.length} 个入口`}
        description="站内的几个去处，和一些常用的地方。"
        title="传送门"
      />
      <PortalGrid emptyText="暂时还没有可展示的传送门入口。" links={links} />
    </section>
  );
}
