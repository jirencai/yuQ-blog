export type ArticleBlock =
  | { type: "heading"; level: 1 | 2 | 3; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "unordered-list"; items: string[] }
  | { type: "ordered-list"; items: string[] }
  | { type: "blockquote"; lines: string[] }
  | { type: "image"; src: string; alt: string; title?: string }
  | { type: "code"; language: string; code: string }
  | { type: "math"; tex: string };

export type TocEntry = {
  id: string;
  text: string;
  level: 2 | 3;
};

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`~!@#$%^&*()+=\[\]{}|\\:;"'<>,.?/]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function isOrderedListLine(line: string): boolean {
  return /^\d+\.\s+/.test(line);
}

function isUnorderedListLine(line: string): boolean {
  return /^-\s+/.test(line);
}

function isMathFenceLine(line: string): boolean {
  return line.startsWith("$$");
}

function stripListPrefix(line: string): string {
  return line.replace(/^(-|\d+\.)\s+/, "").trim();
}

function extractWords(text: string): string[] {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/[#>*_\-\[\]\(\)]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function parseImageLine(line: string): { src: string; alt: string; title?: string } | null {
  const match = line.match(/^!\[([^\]]*)\]\((.+?)\)$/);

  if (!match) {
    return null;
  }

  const alt = match[1].trim();
  const payload = match[2].trim();
  const titleMatch = payload.match(/^(\S+)\s+"([^"]+)"$/);

  if (titleMatch) {
    return {
      src: titleMatch[1].trim(),
      alt,
      title: titleMatch[2].trim()
    };
  }

  return {
    src: payload,
    alt
  };
}

export function parseArticleBlocks(content: string): ArticleBlock[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ArticleBlock[] = [];
  const headingCountById = new Map<string, number>();
  let index = 0;

  while (index < lines.length) {
    const rawLine = lines[index] ?? "";
    const line = rawLine.trim();

    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const language = line.slice(3).trim().toLowerCase();
      const codeLines: string[] = [];
      index += 1;

      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        codeLines.push(lines[index]);
        index += 1;
      }

      if (index < lines.length) {
        index += 1;
      }

      blocks.push({
        type: "code",
        language: language || "text",
        code: codeLines.join("\n").trimEnd()
      });
      continue;
    }

    // Display math: `$$...$$` on one line, or opened and closed by `$$` across lines.
    if (isMathFenceLine(line)) {
      const closesOnSameLine = line.length > 4 && line.endsWith("$$");
      const texLines: string[] = [closesOnSameLine ? line.slice(2, -2) : line.slice(2)];
      index += 1;

      if (!closesOnSameLine) {
        while (index < lines.length) {
          const mathLine = lines[index].trim();
          index += 1;

          if (mathLine.endsWith("$$")) {
            texLines.push(mathLine.slice(0, -2));
            break;
          }

          texLines.push(mathLine);
        }
      }

      const tex = texLines.join("\n").trim();
      if (tex) {
        blocks.push({ type: "math", tex });
      }
      continue;
    }

    const image = parseImageLine(line);
    if (image) {
      blocks.push({
        type: "image",
        src: image.src,
        alt: image.alt,
        title: image.title
      });
      index += 1;
      continue;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3;
      const text = headingMatch[2].trim();
      const baseId = slugifyHeading(text) || "section";
      const count = (headingCountById.get(baseId) ?? 0) + 1;
      headingCountById.set(baseId, count);
      const id = count === 1 ? baseId : `${baseId}-${count}`;

      blocks.push({
        type: "heading",
        level,
        text,
        id
      });
      index += 1;
      continue;
    }

    if (line.startsWith(">")) {
      const quoteLines: string[] = [];

      while (index < lines.length && lines[index].trim().startsWith(">")) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }

      blocks.push({
        type: "blockquote",
        lines: quoteLines.filter(Boolean)
      });
      continue;
    }

    if (isUnorderedListLine(line)) {
      const items: string[] = [];

      while (index < lines.length && isUnorderedListLine(lines[index].trim())) {
        items.push(stripListPrefix(lines[index].trim()));
        index += 1;
      }

      blocks.push({
        type: "unordered-list",
        items
      });
      continue;
    }

    if (isOrderedListLine(line)) {
      const items: string[] = [];

      while (index < lines.length && isOrderedListLine(lines[index].trim())) {
        items.push(stripListPrefix(lines[index].trim()));
        index += 1;
      }

      blocks.push({
        type: "ordered-list",
        items
      });
      continue;
    }

    const paragraphLines: string[] = [];
    while (index < lines.length) {
      const paragraphLine = lines[index].trim();
      if (
        !paragraphLine ||
        paragraphLine.startsWith("```") ||
        isMathFenceLine(paragraphLine) ||
        parseImageLine(paragraphLine) !== null ||
        paragraphLine.startsWith(">") ||
        isUnorderedListLine(paragraphLine) ||
        isOrderedListLine(paragraphLine) ||
        /^(#{1,3})\s+/.test(paragraphLine)
      ) {
        break;
      }

      paragraphLines.push(paragraphLine);
      index += 1;
    }

    if (paragraphLines.length > 0) {
      blocks.push({
        type: "paragraph",
        text: paragraphLines.join(" ")
      });
      continue;
    }

    index += 1;
  }

  return blocks;
}

export function extractTocEntries(content: string): TocEntry[] {
  const entries: TocEntry[] = [];

  for (const block of parseArticleBlocks(content)) {
    if (block.type === "heading" && (block.level === 2 || block.level === 3)) {
      entries.push({
        id: block.id,
        text: block.text,
        level: block.level
      });
    }
  }

  return entries;
}

const MIN_TOC_ENTRIES = 5;
const MAX_TOC_ENTRIES = 14;

// A short article reads fine without a table of contents, and a long one with
// many subsections keeps only its h2 headings so the rail stays scannable.
export function selectTocEntries(entries: TocEntry[]): TocEntry[] {
  if (entries.length < MIN_TOC_ENTRIES) {
    return [];
  }

  const hasChildHeadings = entries.some((entry) => entry.level === 3);

  if (hasChildHeadings && entries.length > MAX_TOC_ENTRIES) {
    return entries.filter((entry) => entry.level === 2);
  }

  return entries;
}

export function estimateReadingTimeMinutes(content: string): number {
  const words = extractWords(content).length;
  return Math.max(1, Math.ceil(words / 220));
}
