import type { MetadataRoute } from "next";
import { getAllPostsMeta } from "@/lib/posts/repository";
import { buildAbsoluteUrl } from "@/lib/seo/metadata";
import { isSectionVisible } from "@/lib/site/sections";

function toLastModified(date: string): Date {
  const parsed = Date.parse(date);
  return Number.isNaN(parsed) ? new Date() : new Date(parsed);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages: MetadataRoute.Sitemap = ["/", "/blog", "/about", "/daily", "/friends", "/portal"]
    .filter((path) => isSectionVisible(path))
    .map((path) => ({
      url: buildAbsoluteUrl(path),
      lastModified: now
    }));

  const postPages: MetadataRoute.Sitemap = getAllPostsMeta().map((post) => ({
    url: buildAbsoluteUrl(`/blog/${post.slug}`),
    lastModified: toLastModified(post.date)
  }));

  return [...staticPages, ...postPages];
}
