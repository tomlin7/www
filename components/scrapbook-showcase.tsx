"use client";

import Link from "next/link";
import { ArrowUpRight, Code, Cpu, GitBranch, Terminal } from "@mojilibrary/react";

const TITLE_TILES = [
  { char: "D", bg: "#1c1917", fg: "#faf5eb", rot: "-5deg", pin: true },
  { char: "H", bg: "#dc2626", fg: "#ffffff", rot: "3deg", pin: false },
  { char: "E", bg: "#eab308", fg: "#1c1917", rot: "-3deg", pin: true },
  { char: "E", bg: "#faf5eb", fg: "#1c1917", rot: "4deg", pin: false },
  { char: "R", bg: "#2563eb", fg: "#ffffff", rot: "-4deg", pin: true },
  { char: "A", bg: "#f97316", fg: "#1c1917", rot: "2deg", pin: false },
  { char: "J", bg: "#1c1917", fg: "#fde047", rot: "-3deg", pin: true },
];

export function ScrapbookShowcase() {
  return (
    <div className="sb-page-wrapper">
      <main id="main-content" className="sb-board">
        {/* Top Date / Manila Tag Strip */}
        <header className="sb-top-strip">
          <span className="sb-manila-tag">TOMLIN7 · MEMORY LOG &apos;26</span>
          <span className="sb-manila-tag is-tilted">BIT MESRA · CSE &apos;27</span>
        </header>

        {/* Ransom-Note Cutout Title + Yarn String */}
        <section className="sb-ransom-hero" aria-label="Dheeraj">
          <svg
            className="sb-yarn-svg"
            viewBox="0 0 600 90"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M36 22 Q125 65 205 26 T370 30 T550 24"
              stroke="#2563eb"
              strokeWidth="2.2"
              strokeLinecap="round"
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

        {/* Middle Collage: Torn Ruled Notebook + Taped Polaroids */}
        <section className="sb-collage-grid">
          {/* Torn Ruled Notebook Sheet */}
          <article className="sb-notebook-sheet">
            <span className="sb-tape sb-tape-tl" aria-hidden="true" />
            <span className="sb-tape sb-tape-tr" aria-hidden="true" />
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
                <span>× ○ ×</span>
                <span className="sb-stamp-round">BENGALURU / RANCHI</span>
              </div>
            </div>
          </article>

          {/* Polaroid 1: Hiroshi OS */}
          <Link href="/projects/hiroshi-os" className="sb-polaroid is-left">
            <span className="sb-tape sb-tape-top" aria-hidden="true" />
            <div className="sb-polaroid-frame is-dark">
              <div className="sb-polaroid-art">
                <Cpu width={32} height={32} />
                <span className="sb-polaroid-code">hiroshi::replay()</span>
              </div>
            </div>
            <div className="sb-polaroid-caption">
              <strong>Hiroshi OS</strong>
              <span>Rust · SQLite · GPUIX</span>
            </div>
          </Link>

          {/* Polaroid 2: Biscuit & quorumkv */}
          <Link href="/projects/biscuit" className="sb-polaroid is-right">
            <span className="sb-pushpin sb-pin-center" aria-hidden="true" />
            <div className="sb-polaroid-frame is-warm">
              <div className="sb-polaroid-art">
                <Code width={30} height={30} />
                <span className="sb-polaroid-code">ast.rs · raft</span>
              </div>
            </div>
            <div className="sb-polaroid-caption">
              <strong>Biscuit &amp; quorumkv</strong>
              <span>Tree-sitter · Raft · WAL</span>
            </div>
          </Link>

          {/* Newsprint Clipping: OSS */}
          <Link href="/oss" className="sb-newsprint-clip">
            <span className="sb-tape sb-tape-corner" aria-hidden="true" />
            <div className="sb-clip-header">
              <GitBranch width={15} height={15} />
              <span>THE OSS CHRONICLE</span>
            </div>
            <h2 className="sb-clip-title">4,766+ Commits &amp; Counting</h2>
            <p className="sb-clip-meta">
              @hiroshi-os · @biscuit-extensions · Zulip · KubeVirt
            </p>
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
