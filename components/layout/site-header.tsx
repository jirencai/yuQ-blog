"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { isSectionVisible } from "@/lib/site/sections";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/blog", label: "文章" },
  { href: "/daily", label: "日常" },
  { href: "/friends", label: "友链" },
  { href: "/portal", label: "传送门" },
  { href: "/about", label: "关于" }
].filter((item) => isSectionVisible(item.href));

export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileNavOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function isActivePath(href: string): boolean {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function navLinkClass(href: string): string {
    return isActivePath(href)
      ? "text-[color:var(--text)] underline decoration-[color:var(--accent)] decoration-1 underline-offset-[6px]"
      : "text-[color:var(--muted)] hover:text-[color:var(--text)]";
  }

  return (
    <header className="sticky top-0 z-20 border-b border-[color:var(--border)] bg-[color-mix(in_srgb,var(--bg)_90%,transparent)]">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link className="text-xl font-semibold tracking-[0.06em] text-[color:var(--text)] no-underline" href="/" onClick={() => setIsMobileNavOpen(false)}>
          yuQ
        </Link>

        <div className="hidden items-center gap-6 sm:flex">
          <nav className="flex items-center gap-5 text-[15px]">
            {navItems.map((item) => (
              <Link className={`no-underline transition-colors ${navLinkClass(item.href)}`} href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 sm:hidden">
          <ThemeToggle />
          <button
            aria-controls="mobile-nav-panel"
            aria-expanded={isMobileNavOpen}
            className="text-[15px] text-[color:var(--muted)] transition-colors hover:text-[color:var(--text)]"
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            type="button"
          >
            {isMobileNavOpen ? "收起" : "目录"}
          </button>
        </div>
      </div>

      {isMobileNavOpen ? (
        <nav className="mx-auto grid max-w-3xl grid-cols-3 gap-y-3 border-t border-[color:var(--border)] px-4 py-4 text-[15px] sm:hidden" id="mobile-nav-panel">
          {navItems.map((item) => (
            <Link
              className={`no-underline transition-colors ${navLinkClass(item.href)}`}
              href={item.href}
              key={item.href}
              onClick={() => setIsMobileNavOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
