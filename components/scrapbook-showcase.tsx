"use client";

import Link from "next/link";
import { ArrowUpRight, Code, GitBranch, Terminal } from "@mojilibrary/react";

const TITLE_TILES = [
  { char: "D", bg: "#14532d", fg: "#fef3c7", rot: "-7deg", font: "var(--font-instrument)", w: "68px", h: "82px", pin: true },
  { char: "H", bg: "#dc2626", fg: "#ffffff", rot: "4deg", font: "var(--font-syne)", w: "64px", h: "76px", pin: false },
  { char: "E", bg: "#2563eb", fg: "#ffffff", rot: "-4deg", font: "var(--font-sans)", w: "60px", h: "84px", pin: true },
  { char: "E", bg: "#faf5eb", fg: "#ea580c", rot: "5deg", font: "var(--font-instrument)", w: "66px", h: "74px", pin: false },
  { char: "R", bg: "#eab308", fg: "#1c1917", rot: "-5deg", font: "var(--font-geist-mono)", w: "62px", h: "82px", pin: true },
  { char: "A", bg: "#1c1917", fg: "#faf5eb", rot: "3deg", font: "var(--font-syne)", w: "68px", h: "78px", pin: false },
  { char: "J", bg: "#f97316", fg: "#ffffff", rot: "-4deg", font: "var(--font-caveat)", w: "60px", h: "80px", pin: true },
];

export function ScrapbookShowcase() {
  return (
    <div className="sb-page-wrapper">
      <main id="main-content" className="sb-board">
        {/* Top Manila Date / Tag Strip */}
        <header className="sb-top-strip">
          <span className="sb-manila-tag">
            <span className="sb-tape sb-tape-mini" aria-hidden="true" />
            TOMLIN7 · COLLAGE &apos;26
          </span>
          <span className="sb-manila-tag is-tilted">
            <span className="sb-pushpin sb-pin-sm" aria-hidden="true" />
            BIT MESRA · CSE &apos;27
          </span>
        </header>

        {/* Ransom-Note Cutout Title + Zig-Zag Yarn Strings */}
        <section className="sb-ransom-hero" aria-label="Dheeraj">
          <svg
            className="sb-yarn-svg"
            viewBox="0 0 640 110"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M42 18 L158 78 L254 14 L388 82 L505 20 L592 74"
              stroke="#1d4ed8"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M90 86 L210 22 L334 80 L452 16 L568 62"
              stroke="#ea580c"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.88"
            />
          </svg>
          <div className="sb-ransom-row">
            {TITLE_TILES.map((tile, idx) => (
              <span
                key={idx}
                className="sb-cutout-letter"
                style={{
                  backgroundColor: tile.bg,
                  color: tile.fg,
                  fontFamily: tile.font,
                  width: tile.w,
                  height: tile.h,
                  transform: `rotate(${tile.rot})`,
                }}
              >
                {tile.pin && <span className="sb-pushpin" aria-hidden="true" />}
                {tile.char}
              </span>
            ))}
          </div>
          <div className="sb-subtitle-tape">
            <span>SYSTEMS · KERNELS · TOOLING</span>
          </div>
        </section>

        {/* Middle Collage: Punched Torn Notebook + CRT Polaroid + Taped Clippings */}
        <section className="sb-collage-grid">
          {/* Torn Ruled Notebook Sheet with Binder Holes & Pen Doodles */}
          <article className="sb-notebook-sheet">
            <span className="sb-tape sb-tape-tl" aria-hidden="true" />
            <span className="sb-tape sb-tape-tr" aria-hidden="true" />
            <div className="sb-binder-holes" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="sb-notebook-margin" aria-hidden="true" />
            <div className="sb-notebook-content">
              <span className="sb-hand-kicker">Field notes —</span>
              <p className="sb-hand-body">
                Undergrad at BIT Mesra focused on distributed consensus, OS
                internals, and developer ergonomics. Currently interning at{" "}
                <Link href="/resume#professional-experience" className="sb-highlight-ink">
                  Valura.Ai CTO&apos;s Office
                </Link>{" "}
                building AI gateway infra &amp; payment ledger tests.
              </p>
              <div className="sb-notebook-doodles" aria-hidden="true">
                <span className="sb-tic-tac">O × / × O</span>
                <span className="sb-stamp-round">BENGALURU / RANCHI</span>
              </div>
            </div>
          </article>

          {/* Polaroid 1: Retro CRT Terminal (Hiroshi OS) */}
          <Link href="/projects/hiroshi-os" className="sb-polaroid is-left">
            <span className="sb-tape sb-tape-top" aria-hidden="true" />
            <div className="sb-polaroid-frame is-media">
              <img
                src="/scrapbook/crt-terminal.jpg"
                alt="Retro CRT monitor showing Hiroshi OS kernel terminal"
                className="sb-polaroid-photo"
              />
              <span className="sb-torn-date-badge">RUST · SQLITE</span>
            </div>
            <div className="sb-polaroid-caption">
              <strong>Hiroshi OS</strong>
              <span>Durable AI Execution Engine</span>
            </div>
          </Link>

          {/* Polaroid 2: Biscuit & quorumkv */}
          <Link href="/projects/biscuit" className="sb-polaroid is-right">
            <span className="sb-pushpin sb-pin-center" aria-hidden="true" />
            <div className="sb-polaroid-frame is-warm">
              <div className="sb-polaroid-art">
                <Code width={32} height={32} />
                <span className="sb-polaroid-code">ast.rs · quorumkv</span>
              </div>
            </div>
            <div className="sb-polaroid-caption">
              <strong>Biscuit &amp; Raft</strong>
              <span>Tree-sitter · WAL · Porcupine</span>
            </div>
          </Link>

          {/* Newsprint Clipping: OSS */}
          <Link href="/oss" className="sb-newsprint-clip">
            <span className="sb-tape sb-tape-corner" aria-hidden="true" />
            <div className="sb-clip-header">
              <GitBranch width={15} height={15} />
              <span>THE OSS CHRONICLE · ISSUE 4766</span>
            </div>
            <h2 className="sb-clip-title">4,766+ Commits &amp; Counting</h2>
            <p className="sb-clip-meta">
              @hiroshi-os · @biscuit-extensions · Zulip · prometheus-operator · KubeVirt
            </p>
            <span className="sb-torn-yellow-slip">OPEN SOURCE ARCHIVE →</span>
          </Link>
        </section>

        {/* Bottom Taped Scrap Links */}
        <footer className="sb-footer-scraps">
          <div className="sb-scrap-links">
            <Link href="/projects" className="sb-scrap-btn">
              <span>Projects</span>
              <ArrowUpRight width={14} height={14} />
            </Link>
            <Link href="/resume" className="sb-scrap-btn is-yellow">
              <span>Resume</span>
              <ArrowUpRight width={14} height={14} />
            </Link>
            <Link href="/journal" className="sb-scrap-btn">
              <span>Journal</span>
              <ArrowUpRight width={14} height={14} />
            </Link>
            <Link href="/terminal" className="sb-scrap-btn is-dark">
              <Terminal width={14} height={14} />
              <span>Unkernel</span>
            </Link>
          </div>
          <a href="mailto:hello@tomlin7.com" className="sb-hand-sign">
            — hello@tomlin7.com
          </a>
        </footer>
      </main>
    </div>
  );
}
