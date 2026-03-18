"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const navItems = [
  { href: "/", label: "首页" },
  { href: "/blog", label: "博客" },
  { href: "/about", label: "关于" }
];

const exploreItems = [
  { href: "/daily", label: "日常" },
  { href: "/friends", label: "友链" },
  { href: "/portal", label: "传送门" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isMobileExploreOpen, setIsMobileExploreOpen] = useState(false);
  const [isDesktopExploreOpen, setIsDesktopExploreOpen] = useState(false);
  const desktopExploreRef = useRef<HTMLDivElement>(null);

  const navButtonClass = useMemo(
    () =>
      "rounded-full px-3 py-1 no-underline transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100",
    []
  );

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!desktopExploreRef.current) {
        return;
      }

      if (!desktopExploreRef.current.contains(event.target as Node)) {
        setIsDesktopExploreOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDesktopExploreOpen(false);
        setIsMobileExploreOpen(false);
        setIsMobileNavOpen(false);
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function isActivePath(href: string): boolean {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const desktopExploreActive = exploreItems.some((item) => isActivePath(item.href));

  function closeAllMenus() {
    setIsMobileNavOpen(false);
    setIsMobileExploreOpen(false);
    setIsDesktopExploreOpen(false);
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-[color:var(--bg)]/90 backdrop-blur-xl dark:border-slate-800/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link className="no-underline" href="/">
          <span className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-xs dark:border-slate-700 dark:bg-slate-900">yQ</span>
            yuQ Blog
          </span>
        </Link>

        <div className="hidden items-center gap-3 sm:flex">
          <nav className="flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/80 px-2 py-1 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            {navItems.map((item) => (
              <Link
                className={`${navButtonClass} ${isActivePath(item.href) ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100" : ""}`}
                href={item.href}
                key={item.href}
                onClick={closeAllMenus}
              >
                {item.label}
              </Link>
            ))}
            <div className="relative" ref={desktopExploreRef}>
              <button
                aria-expanded={isDesktopExploreOpen}
                aria-haspopup="menu"
                className={`${navButtonClass} ${desktopExploreActive ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100" : ""}`}
                onClick={() => setIsDesktopExploreOpen((prev) => !prev)}
                type="button"
              >
                Explore
              </button>
              {isDesktopExploreOpen ? (
                <div className="absolute right-0 top-11 z-30 w-40 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-900" role="menu">
                  {exploreItems.map((item) => (
                    <Link
                      className={`block rounded-lg px-3 py-2 text-sm no-underline transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100 ${isActivePath(item.href) ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100" : ""}`}
                      href={item.href}
                      key={item.href}
                      onClick={closeAllMenus}
                      role="menuitem"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <ThemeToggle />
          <button
            aria-controls="mobile-nav-panel"
            aria-expanded={isMobileNavOpen}
            className="rounded-full border border-slate-300 bg-white/90 px-3 py-1 text-sm font-medium text-slate-700 transition hover:border-sky-500 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-slate-800"
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            type="button"
          >
            菜单
          </button>
        </div>
      </div>

      {isMobileNavOpen ? (
        <div className="border-t border-slate-200/80 px-4 pb-3 pt-3 sm:hidden dark:border-slate-800/80" id="mobile-nav-panel">
          <nav className="space-y-1 rounded-2xl border border-slate-200/90 bg-white/85 p-2 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            {navItems.map((item) => (
              <Link
                className={`block rounded-xl px-3 py-2 no-underline transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100 ${isActivePath(item.href) ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100" : ""}`}
                href={item.href}
                key={item.href}
                onClick={closeAllMenus}
              >
                {item.label}
              </Link>
            ))}
            <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/80">
              <button
                aria-expanded={isMobileExploreOpen}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                onClick={() => setIsMobileExploreOpen((prev) => !prev)}
                type="button"
              >
                Explore
                <span>{isMobileExploreOpen ? "-" : "+"}</span>
              </button>
              {isMobileExploreOpen ? (
                <div className="space-y-1 px-2 pb-2">
                  {exploreItems.map((item) => (
                    <Link
                      className={`block rounded-lg px-3 py-2 text-sm no-underline transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100 ${isActivePath(item.href) ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100" : ""}`}
                      href={item.href}
                      key={item.href}
                      onClick={closeAllMenus}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
