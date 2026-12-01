"use client";

import Link from "next/link";

export function ScrapbookShowcase() {
  return (
    <div className="sb-page-wrapper">
      <main id="main-content" className="sb-board">
        {/* Decorative Figma Scrapbook Desk Textures & Doodles */}
        <div className="sb-decor-layer" aria-hidden="true">
          <img
            src="/scrapbook/figma/doodle-top-left.png"
            alt=""
            className="sb-decor sb-decor-tl"
          />
          <img
            src="/scrapbook/figma/star-confetti.webp"
            alt=""
            className="sb-decor sb-decor-stars"
          />
          <img
            src="/scrapbook/figma/heart-doodle.svg"
            alt=""
            className="sb-decor sb-decor-heart"
          />
          <img
            src="/scrapbook/figma/doodle-flower.png"
            alt=""
            className="sb-decor sb-decor-flower"
          />
          <img
            src="/scrapbook/figma/smiley-doodle.svg"
            alt=""
            className="sb-decor sb-decor-smiley"
          />
          <img
            src="/scrapbook/figma/doodle-coil-2.png"
            alt=""
            className="sb-decor sb-decor-coil"
          />
          <img
            src="/scrapbook/figma/spring-doodle.svg"
            alt=""
            className="sb-decor sb-decor-spring"
          />
          <img
            src="/scrapbook/figma/coffee-stain.webp"
            alt=""
            className="sb-decor sb-decor-coffee"
          />
          <img
            src="/scrapbook/figma/doodle-star.png"
            alt=""
            className="sb-decor sb-decor-star"
          />
          <img
            src="/scrapbook/figma/pencil-shavings.png"
            alt=""
            className="sb-decor sb-decor-shavings"
          />
          <img
            src="/scrapbook/figma/pencils.webp"
            alt=""
            className="sb-decor sb-decor-pencils"
          />
          <img
            src="/scrapbook/figma/doodle-marker.png"
            alt=""
            className="sb-decor sb-decor-marker"
          />
        </div>

        {/* Hero Copy (Serif + Yellow Highlighter) */}
        <section className="sb-hero">
          <h1 className="sb-hero-title">
            Hi, I&apos;m <span className="sb-highlight">Dheeraj</span>
          </h1>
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
                <h2 className="sb-card-title">Hiroshi OS</h2>
                <p className="sb-card-meta">2026 · Rust, SQLite &amp; GPUIX</p>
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
              <div className="sb-tall-visual is-oss">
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

        {/* Bottom CTA */}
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
            <Link href="/terminal" className="sb-story-link">
              <span>Open Unkernel</span>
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
