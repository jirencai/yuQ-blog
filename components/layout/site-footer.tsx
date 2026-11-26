import Link from "next/link";
import { profile } from "@/lib/site/content";
import { isSectionVisible } from "@/lib/site/sections";

const footerLinks = [
  { href: "/blog", label: "文章" },
  { href: "/daily", label: "日常" },
  { href: "/friends", label: "友链" },
  { href: "/about", label: "关于" }
].filter((item) => isSectionVisible(item.href));

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-[color:var(--border)] bg-[color:var(--panel)]">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="space-y-2">
          <p className="text-lg font-bold tracking-[0.06em] text-[color:var(--text)]">{profile.name}</p>
          <p className="text-sm leading-7 text-[color:var(--muted)]">{profile.tagline}</p>
        </div>
        <div className="space-y-2 sm:text-right">
          <nav className="flex flex-wrap gap-x-5 gap-y-1 sm:justify-end">
            {footerLinks.map((item) => (
              <Link className="quiet-link" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs tracking-[0.12em] text-[color:var(--muted)] opacity-80">
            © {year} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
