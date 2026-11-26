import Image from "next/image";
import type { ReactNode } from "react";
import { parseArticleBlocks } from "@/lib/posts/markdown";

type PostContentProps = {
  content: string;
};

// Element styling lives in `.article-body` (app/globals.css) so spacing rules
// that depend on siblings, like a heading's following block, can apply.
function renderInlineText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const inlinePattern = /(`[^`]+`)|(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = inlinePattern.exec(text);

  while (match) {
    if (match.index > lastIndex) {
      nodes.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex, match.index)}</span>);
    }

    if (match[1]) {
      nodes.push(<code key={`code-${match.index}`}>{match[1].slice(1, -1)}</code>);
    } else if (match[2]) {
      const label = match[3];
      const href = match[4];
      const isExternal = /^https?:\/\//.test(href);

      nodes.push(
        <a
          href={href}
          key={`link-${match.index}`}
          rel={isExternal ? "noreferrer noopener" : undefined}
          target={isExternal ? "_blank" : undefined}
        >
          {label}
        </a>
      );
    } else if (match[5]) {
      nodes.push(<strong key={`strong-${match.index}`}>{match[6]}</strong>);
    } else if (match[7]) {
      nodes.push(
        <em key={`em-${match.index}`} className="italic">
          {match[8]}
        </em>
      );
    }

    lastIndex = inlinePattern.lastIndex;
    match = inlinePattern.exec(text);
  }

  if (lastIndex < text.length) {
    nodes.push(<span key={`text-${lastIndex}`}>{text.slice(lastIndex)}</span>);
  }

  return nodes.length > 0 ? nodes : [<span key="text-full">{text}</span>];
}

export function PostContent({ content }: PostContentProps) {
  const blocks = parseArticleBlocks(content);

  return (
    <section className="article-body">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const HeadingTag = `h${block.level}` as "h1" | "h2" | "h3";

          return (
            <HeadingTag id={block.id} key={`${block.id}-${index}`}>
              {block.text}
            </HeadingTag>
          );
        }

        if (block.type === "paragraph") {
          return <p key={`paragraph-${index}`}>{renderInlineText(block.text)}</p>;
        }

        if (block.type === "unordered-list" || block.type === "ordered-list") {
          const ListTag = block.type === "unordered-list" ? "ul" : "ol";

          return (
            <ListTag key={`list-${index}`}>
              {block.items.map((item, itemIndex) => (
                <li key={`list-item-${index}-${itemIndex}`}>{renderInlineText(item)}</li>
              ))}
            </ListTag>
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote key={`quote-${index}`}>
              {block.lines.map((line, lineIndex) => (
                <p key={`quote-line-${index}-${lineIndex}`}>{renderInlineText(line)}</p>
              ))}
            </blockquote>
          );
        }

        if (block.type === "image") {
          return (
            <figure key={`image-${index}`}>
              <Image
                alt={block.alt || "Article image"}
                className="h-auto w-full object-cover"
                height={720}
                loading="lazy"
                src={block.src}
                unoptimized
                width={1280}
              />
              {block.title ? <figcaption>{block.title}</figcaption> : null}
            </figure>
          );
        }

        return (
          <pre key={`code-${index}`}>
            <code className="font-mono">{block.code}</code>
          </pre>
        );
      })}
    </section>
  );
}
