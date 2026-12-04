"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/site";
import { PaperFold } from "@/components/paper-fold";
import { ScrapbookFilters } from "@/components/scrapbook-filters";
import { SkinBackdrop } from "@/components/skin-backdrop";
import { SkinSpinner } from "@/components/skin-spinner";
import { useSkin } from "@/components/skin-provider";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { skin } = useSkin();
  const isTerminal = pathname === "/terminal";
  const home = pathname === "/";
  const visual =
    pathname === "/gallery" || pathname.startsWith("/projects") || isTerminal;
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", skin.isDark ? "#1a1917" : "#f5f4f1");
  }, [skin]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 1023px)");
    const closeOnDesktop = () => {
      if (!mobile.matches) setMenuPath(null);
    };
    mobile.addEventListener("change", closeOnDesktop);
    return () => mobile.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuPath(null);
        menuButton.current?.focus();
      }
      if (event.key !== "Tab") return;
      const controls = [
        menuButton.current,
        ...Array.from(
          menu.current?.querySelectorAll<HTMLElement>("a, button") ?? [],
        ),
      ].filter((element): element is HTMLElement => !!element);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  const active = (href: string) =>
    href === "/" ? home : pathname.startsWith(href);

  return (
    <div
      className={`site-shell${home ? " is-home" : " is-content"}${visual ? " is-visual" : ""}${isTerminal ? " is-terminal" : ""}${!skin.isDark ? " light" : ""}`}
    >
      <PaperFold />
      {skin.id === "scrapbook" && <ScrapbookFilters />}
      {!isTerminal && <SkinBackdrop />}
      <a className="skip-link" href="#main-content">
        skip to content
      </a>
      {!isTerminal && (
        <nav className="desktop-nav" aria-label="Main">
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
      {!isTerminal && (
        <div className="mobile-header">
          <button
            ref={menuButton}
            className="menu-toggle"
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            <span>
              Dheeraj
              {!home && (
                <span className="mobile-section">
                  {" "}
                  / {pathname.split("/")[1]}
                </span>
              )}
            </span>
            <span
              className={`menu-dots${menuOpen ? " open" : ""}`}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      )}
      {!isTerminal && menuOpen && (
        <nav
          ref={menu}
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? "page" : undefined}
              onClick={() => setMenuPath(null)}
            >
              {label === "oss"
                ? "OSS"
                : label[0].toUpperCase() + label.slice(1)}
            </Link>
          ))}
        </nav>
      )}
      <div className="site-body" inert={menuOpen}>
        {children}
      </div>
      {!isTerminal && <SkinSpinner />}
    </div>
  );
}
