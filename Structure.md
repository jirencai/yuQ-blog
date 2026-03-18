# Structure Review

Last updated: 2026-03-18

## Project Overview

`yuQ-blog` is a content-first blog built with Next.js App Router. Posts are local Markdown/MDX files under `content/posts`, parsed on the server, and rendered by custom React components.

## Tech Stack and Tooling

- Framework: Next.js 16 (`app/` router)
- UI: React 19 + Tailwind CSS
- Language: TypeScript
- Content parsing: `gray-matter`
- Scripts:
  - `npm run dev`
  - `npm run lint`
  - `npm run build`
  - `npm run typecheck`

## Directory Map

- `.agents/`
  - Agent/project rules (`AGENTS.md`).
- `.codex/skills/`
  - Local Codex skills (`debug`, `review-report`, `structure-review`).
- `.debug/`, `.review/`
  - Generated debug/review logs.
- `app/`
  - Route entry points and metadata routes.
  - `layout.tsx`: root shell (`SiteHeader`, `SiteFooter`).
  - `page.tsx`: home page with recent posts.
  - `about/page.tsx`: about page.
  - `blog/page.tsx`: blog index.
  - `blog/[slug]/page.tsx`: post detail route (static params + metadata).
  - `robots.ts`, `sitemap.ts`, icon/opengraph generators.
- `components/`
  - `blog/`: post list/card/content/TOC/pagination components.
  - `layout/`: header/footer/theme toggle.
- `content/posts/`
  - Source content (`.md` / `.mdx`) with frontmatter.
- `lib/`
  - `posts/repository.ts`: post discovery, frontmatter normalization, sorting, adjacency, slug lookup.
  - `posts/markdown.ts`: lightweight markdown block parser, TOC extraction, reading-time estimate.
  - `posts/types.ts`: domain types (`Post`, `PostMeta`).
  - `seo/metadata.ts`: site/page/article metadata builders.
- `public/images/`
  - Post cover and hero assets.
- `app/globals.css`
  - Design tokens, component utility classes, light/dark theme variables.

## Runtime and Content Flow

1. Content files are read from `content/posts` using `lib/posts/repository.ts`.
2. Frontmatter is normalized (`date`, `tags`, optional image fields).
3. Route pages fetch post metadata/content synchronously in server components.
4. `components/blog/post-content.tsx` renders parsed markdown blocks from `lib/posts/markdown.ts`.
5. `app/blog/[slug]/page.tsx` builds TOC and reading time from raw content.
6. Metadata is centralized in `lib/seo/metadata.ts` and reused across routes.

## Content Schema (Frontmatter)

Expected fields in posts:

- `title: string`
- `date: string | Date` (normalized to `YYYY-MM-DD`)
- `summary?: string`
- `tags?: string[] | comma-separated string`
- `coverImage?: string`
- `coverAlt?: string`

## Maintenance Notes

- Add a new article: create `content/posts/<slug>.mdx` with valid frontmatter.
- Add a new page/route: create file(s) in `app/` and reuse metadata helpers.
- Add shared blog rendering behavior: prefer `components/blog` + `lib/posts`.
- Keep structural docs current: update this file when directories or ownership boundaries change.
