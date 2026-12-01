"use client";

import Link from "next/link";
import { ScrapbookDecor } from "@/components/scrapbook-decor";

const CUTOUT_NAME = [
  { char: "D", bg: "#14532d", fg: "#fef3c7", rot: "-9deg", font: "var(--font-instrument)", w: "48px", h: "66px", y: "-6px", pin: true },
  { char: "H", bg: "#dc2626", fg: "#ffffff", rot: "5deg", font: "var(--font-syne)", w: "58px", h: "52px", y: "5px", pin: false },
  { char: "E", bg: "#2563eb", fg: "#ffffff", rot: "-4deg", font: "var(--font-sans)", w: "42px", h: "62px", y: "-3px", pin: true },
  { char: "E", bg: "#fffaa3", fg: "#181717", rot: "8deg", font: "var(--font-instrument)", w: "46px", h: "48px", y: "7px", pin: false },
  { char: "R", bg: "#eab308", fg: "#181717", rot: "-7deg", font: "var(--font-geist-mono)", w: "56px", h: "68px", y: "-5px", pin: true },
  { char: "A", bg: "#181717", fg: "#f4f4f3", rot: "4deg", font: "var(--font-syne)", w: "50px", h: "54px", y: "4px", pin: false },
  { char: "J", bg: "#ea580c", fg: "#ffffff", rot: "10deg", font: "var(--font-caveat)", w: "44px", h: "60px", y: "-2px", pin: true },
];

export function ScrapbookShowcase() {
  return (
    <div className="sb-page-wrapper">
      <main id="main-content" className="sb-board">
        <ScrapbookDecor variant="home" />

        {/* Hero Copy (Serif + Asymmetric Ransom-Cutout Name + Yellow Highlighter) */}
        <section className="sb-hero">
          <div className="sb-hero-top-row">
            <h1 className="sb-hero-title">
              Hi, I&apos;m
            </h1>
            <div className="sb-cutout-name-wrap">
              <svg
                className="sb-hero-yarn"
                viewBox="0 0 390 42"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M22 8 Q72 24 128 11 T242 9 T362 12"
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              {CUTOUT_NAME.map((tile, idx) => (
                <span
                  key={idx}
                  className="sb-hero-cutout-tile"
                  style={{
                    backgroundColor: tile.bg,
                    color: tile.fg,
                    fontFamily: tile.font,
                    width: tile.w,
                    height: tile.h,
                    transform: `translateY(${tile.y}) rotate(${tile.rot})`,
                  }}
                >
                  {tile.pin && (
                    <img
                      src="/scrapbook/pushpin.png"
                      alt=""
                      className="sb-tile-pin"
                      aria-hidden="true"
                    />
                  )}
                  {tile.char}
                </span>
              ))}
            </div>
          </div>

          <p className="sb-hero-sub">
            I&apos;m a <span className="sb-highlight-soft">Systems Engineer</span>{" "}
            based in <span className="sb-highlight-soft">Bengaluru, India</span>,
            building kernels, consensus engines &amp; developer tooling at{" "}
            <Link
              href="/resume#professional-experience"
              className="sb-inline-link"
            >
              Valura.Ai CTO&apos;s Office
            </Link>
            .
          </p>
        </section>

        {/* Wide Featured Torn-Paper Card: Hiroshi OS */}
        <article className="sb-wide-card">
          <div className="sb-wide-card-masked">
            <img
              src="/scrapbook/figma/torn-paper-wide.webp"
              alt=""
              className="sb-card-paper-bg"
              aria-hidden="true"
            />
            <div className="sb-wide-card-grid">
              <div className="sb-wide-media">
                <img
                  src="/scrapbook/crt-terminal.jpg"
                  alt="Hiroshi OS durable AI execution engine"
                  className="sb-wide-photo"
                />
              </div>
              <div className="sb-wide-copy">
                <span className="sb-blue-torn-tag">RUST · SQLITE · GPUIX</span>
                <h2 className="sb-card-title">Hiroshi OS</h2>
                <p className="sb-card-meta">2026 · durable AI execution</p>
                <p className="sb-card-desc">
                  Durable AI execution engine with typed replay feeds, SQLite
                  persistence, and crash recovery built from first principles.
                </p>
                <Link href="/projects/hiroshi-os" className="sb-story-link">
                  <span>Read the full story</span>
                  <img
                    src="/scrapbook/figma/link-arrow.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </Link>
              </div>
            </div>
          </div>
          <img
            src="/scrapbook/figma/tape-vertical.webp"
            alt=""
            className="sb-tape-vert"
            aria-hidden="true"
          />
        </article>

        {/* Two-Column Torn-Paper Project Row */}
        <section className="sb-two-col-row">
          <article className="sb-tall-card">
            <div className="sb-tall-card-masked">
              <img
                src="/scrapbook/figma/torn-paper-tall.webp"
                alt=""
                className="sb-card-paper-bg"
                aria-hidden="true"
              />
              <div className="sb-tall-visual is-biscuit">
                <div className="sb-mini-editor">
                  <div className="sb-mini-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <code>ast::parse(src, &amp;RUST)</code>
                </div>
              </div>
              <div className="sb-tall-copy">
                <h2 className="sb-card-title is-sm">Biscuit &amp; quorumkv</h2>
                <p className="sb-card-meta">2025 · Tree-sitter &amp; Raft</p>
                <Link href="/projects/biscuit" className="sb-story-link">
                  <span>Read the full story</span>
                  <img
                    src="/scrapbook/figma/link-arrow.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </Link>
              </div>
            </div>
            <img
              src="/scrapbook/figma/tape-horizontal.webp"
              alt=""
              className="sb-tape-horiz"
              aria-hidden="true"
            />
          </article>

          <article className="sb-tall-card">
            <div className="sb-tall-card-masked">
              <img
                src="/scrapbook/figma/torn-paper-tall.webp"
                alt=""
                className="sb-card-paper-bg"
                aria-hidden="true"
              />
              <div className="sb-tall-visual is-oss-ruled">
                <div className="sb-oss-stat">
                  <strong>4,766+</strong>
                  <span>commits across @hiroshi-os, Zulip &amp; KubeVirt</span>
                </div>
              </div>
              <div className="sb-tall-copy">
                <h2 className="sb-card-title is-sm">Open Source &amp; OSS</h2>
                <p className="sb-card-meta">Maintainer · Systems &amp; Tooling</p>
                <Link href="/oss" className="sb-story-link">
                  <span>Explore contributions</span>
                  <img
                    src="/scrapbook/figma/link-arrow.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </Link>
              </div>
            </div>
            <img
              src="/scrapbook/figma/tape-horizontal.webp"
              alt=""
              className="sb-tape-horiz"
              aria-hidden="true"
            />
          </article>
        </section>

        {/* Bottom CTA (No Unkernel button — paper fold handles that) */}
        <section className="sb-cta-section">
          <h2 className="sb-cta-title">
            Like what you see? <span className="sb-highlight">Let&apos;s talk.</span>
          </h2>
          <div className="sb-cta-links">
            <a href="mailto:hello@tomlin7.com" className="sb-story-link">
              <span>Say hello</span>
              <img
                src="/scrapbook/figma/link-arrow.svg"
                alt=""
                width={20}
                height={20}
              />
            </a>
            <Link href="/resume" className="sb-story-link">
              <span>View resume</span>
              <img
                src="/scrapbook/figma/link-arrow.svg"
                alt=""
                width={20}
                height={20}
              />
            </Link>
          </div>
        </section>

        <footer className="sb-footer">
          <div className="sb-footer-links">
            <Link href="/projects">Projects</Link>
            <span>•</span>
            <Link href="/resume">Resume</Link>
            <span>•</span>
            <Link href="/journal">Journal</Link>
            <span>•</span>
            <Link href="/blog">Blog</Link>
          </div>
          <p className="sb-footer-note">
            <img
              src="/scrapbook/figma/stick-figure.svg"
              alt=""
              width={16}
              height={22}
            />
            <span>made in bengaluru with systems &amp; coffee — tomlin7</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
