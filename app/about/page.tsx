import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { profile } from "@/lib/site/content";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: "Learn about yuQ Blog and the content-first approach behind this project.",
  path: "/about"
});

export default function AboutPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-4">
        <h1 className="section-title">关于</h1>
        <div aria-hidden="true" className="ink-divider" />
        <p className="section-subtitle">{profile.tagline}</p>
      </header>
      <div className="article-body card px-5 py-8 sm:px-10 sm:py-10">
        <p>{profile.bio}</p>
        <p>{profile.details}</p>
      </div>
    </section>
  );
}
