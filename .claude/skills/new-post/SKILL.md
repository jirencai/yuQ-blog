---
name: new-post
description: Create a new blog post in content/posts/ with valid frontmatter and only the markdown syntax this blog's custom parser supports. Use when the user wants to write, draft, or scaffold a new post.
---

Create a new post for: $ARGUMENTS

1. Pick a kebab-case slug; the filename is the slug: `content/posts/<slug>.md`. Check that no file with that slug (`.md` or `.mdx`) already exists — never overwrite an existing post.
2. Write UTF-8 (no BOM) with this frontmatter:

   ```md
   ---
   title: <title>
   date: <YYYY-MM-DD, today unless told otherwise>
   summary: <one sentence>
   tags:
     - <tag>
   coverImage: /images/<kebab-case>.svg   # optional; file must exist in public/images/
   coverAlt: <description>                # required if coverImage is set
   ---
   ```

3. Body may use ONLY what `lib/posts/markdown.ts` parses:
   - `#`, `##`, `###` headings (`##`/`###` appear in the TOC)
   - paragraphs separated by blank lines
   - `- ` bullet lists and `1. ` numbered lists, no nesting
   - `> ` blockquotes
   - fenced code blocks with a language tag
   - images on their own line: `![alt](/images/x.svg "caption")`
   - inline: `` `code` ``, `[label](url)`, `**bold**`, `*italic*`

   Do NOT use tables, `####`+, `*` bullets, nested lists, HTML, or JSX — they render as plain text.

4. Run `npm run build` to confirm the post renders, then tell the user the URL path `/blog/<slug>`.
