import type { Metadata } from "next";
import type { ReactNode } from "react";
// LXGW WenKai Screen (霞鹜文楷 屏幕阅读版), GB glyph forms. Self-hosted from the
// npm package; the CSS splits glyphs into unicode-range slices so a page only
// downloads the slices its characters need.
import "lxgw-wenkai-screen-webfont/lxgwwenkaigbscreen.css";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { buildRootMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader />
        <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
