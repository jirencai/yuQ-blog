# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal blog: Next.js 16 (App Router only) + React 19 + TypeScript strict + Tailwind **v3** (not v4). npm only. Deployed on Vercel (not a static export).

## Verification gate

There are no tests. Before every commit run (or `/verify`):

```
npm run lint && npm run typecheck && npm run build
```

`typecheck` runs `next typegen` first because `next-env.d.ts` imports `.next/types/routes.d.ts` — don't call bare `tsc`.

## Rules

- **Never edit, rename, or delete existing files in `content/posts/`** unless the user explicitly asks for that specific post in the current request. Creating a new post is fine.
- Commit messages: `master: <中文描述>` (e.g. `master: 优化UI界面`).
- Agent rules also live in `.agents/AGENTS.md`: prefer pure functions in `lib/`; no new global state without justification; search all call sites before removing a feature flag.
- Only `lib/posts/` touches the filesystem; pages call its sync functions. Components are server components by default — add `"use client"` only when needed.
- Out of scope per `PLANS.md`: backend, DB, auth, CMS, comments, search, i18n. Don't add these unprompted.

## Posts

- Slug = filename (`content/posts/<slug>.md|.mdx`); no `slug` frontmatter. Frontmatter: `title`, `date` (YYYY-MM-DD), `summary`, `tags` (array), `coverImage` (`/images/...`), `coverAlt`. Template in `WRITING_GUIDE.md`.
- Bodies are parsed by a hand-written parser (`lib/posts/markdown.ts`), **not** MDX/remark. Supported: `#`–`###` headings, paragraphs, `-` bullets, `1.` lists (no nesting), `>` quotes, fenced code (no highlighting), standalone `![alt](src "caption")` lines, inline `` `code` ``, `[link](url)`, `**bold**`, `*italic*`. Tables, `####`+, `*` bullets, HTML, and JSX are not rendered. Extend the parser + `components/blog/post-content.tsx` if new syntax is needed.
- Save new posts as UTF-8 without BOM. Images go in `public/images/` with kebab-case names.

## Gotchas

- `app/sitemap.ts` hard-codes static routes — add new pages there manually.
- `NEXT_PUBLIC_SITE_URL` (absolute, no trailing slash; see `.env.example`) drives canonical/OG/sitemap URLs; falls back to `https://yuq-blog.vercel.app`.
- Non-post site content (profile, daily, friends, portal links) is TypeScript data in `lib/site/content.ts`.
- Reusable component classes (`.page-panel`, `.brand-button`, `.quiet-link`, `.kicker`, `.article-body`, …) and light/`.dark` CSS variables are in `app/globals.css`; dark mode is class-based (`yuq-theme` in localStorage).
- Visual style is warm "paper and ink" in three layers: `--bg` paper → `.card` (`--surface` + `--shadow-soft`) → tinted insets (`--panel`, `.chip`, `*-soft`). Umber `--accent` is primary, `--sage` secondary. Color only via the CSS variables (`text-[color:var(--muted)]`, …) so dark mode follows; no `slate-*`/`sky-*` utilities or ad-hoc shadows. Font is LXGW WenKai Screen (npm `lxgw-wenkai-screen-webfont`, imported in `app/layout.tsx`); it has one weight, so bold is synthesized.
