import Link from "next/link";

type SectionHeadingProps = {
  title: string;
  hint?: string;
  href?: string;
  linkText?: string;
  as?: "h1" | "h2";
};

// A title with a small sage mark, an optional one-line hint, and a quiet
// "see all" link on the right.
export function SectionHeading({ title, hint, href, linkText, as: Tag = "h2" }: SectionHeadingProps) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div className="space-y-1">
        <Tag className="flex items-center gap-2.5 text-[22px] font-bold leading-snug text-[color:var(--text)]">
          <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 rounded-[3px] bg-[color:var(--sage)] opacity-80" />
          {title}
        </Tag>
        {hint ? <p className="pl-5 text-sm text-[color:var(--muted)]">{hint}</p> : null}
      </div>
      {href && linkText ? (
        <Link className="quiet-link shrink-0 pb-0.5" href={href}>
          {linkText} →
        </Link>
      ) : null}
    </div>
  );
}
