"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navItems, site } from "@/lib/site";
import { MenuIcon, MoonIcon, SunIcon } from "./Icons";
import { useTheme } from "../interactive/ThemeProvider";

export function Nav({ current = "/" }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const { theme, mounted, toggleTheme } = useTheme();

  useEffect(() => {
    if (current !== "/") return;
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [current]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        drawerRef.current &&
        !drawerRef.current.contains(target) &&
        menuBtnRef.current &&
        !menuBtnRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const hrefFor = (href: string) => (current === "/" ? href.replace(/^\//, "") : href);

  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link className="nav-brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          <span>{site.name}</span>
        </Link>

        <nav aria-label="Primary">
          <ul className="nav-links">
            {navItems.map((item) => {
              const isActive = current === "/" && activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={hrefFor(item.href)}
                    className={isActive ? "is-active" : undefined}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-controls">
          <Link
            className="nav-resume-link"
            href="/resume/"
            aria-current={current === "/resume/" ? "page" : undefined}
          >
            Resume
          </Link>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {mounted && theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        className={`nav-mobile-drawer ${open ? "is-open" : ""}`}
        aria-label="Mobile Navigation"
      >
        {navItems.map((item) => {
          const isActive = current === "/" && activeId === item.id;
          return (
            <a
              key={item.id}
              href={hrefFor(item.href)}
              className={isActive ? "is-active" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          );
        })}
        <Link href="/resume/" onClick={() => setOpen(false)}>
          Resume
        </Link>
        <Link href="/about/" onClick={() => setOpen(false)}>
          Background
        </Link>
      </div>
    </header>
  );
}
