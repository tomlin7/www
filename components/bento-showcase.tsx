"use client";

import Link from "next/link";
import { ArrowRight, Code, Cpu, GitBranch, Terminal } from "@mojilibrary/react";

const WAVE_DOTS = Array.from({ length: 18 }, (_, col) => {
  const height = Math.round(
    18 + Math.sin(col * 0.45) * 14 + Math.cos(col * 0.9) * 8,
  );
  return { col, dots: Math.max(3, Math.round(height / 4)) };
});

const CONTRIB_LEVELS = [
  0, 1, 2, 1, 3, 2, 0, 1, 4, 2, 1, 0,
  1, 2, 3, 4, 2, 1, 2, 3, 1, 2, 4, 3,
  0, 1, 1, 2, 3, 4, 2, 1, 2, 0, 3, 2,
  2, 3, 4, 2, 1, 2, 3, 4, 3, 2, 1, 4,
  1, 0, 2, 3, 2, 1, 0, 2, 4, 3, 2, 1,
];

const RAY_ANGLES = [-52, -38, -24, -12, 0, 12, 24, 38, 52];

export function BentoShowcase() {
  return (
    <div className="bento-page-wrapper">
      <main className="bento-container" id="main-content">
        <div className="bento-grid">
          {/* =================================================================
              TILE 1 (Row 1, Left, 7 cols): Crisp Light Card + Acoustic Wave
             ================================================================= */}
          <Link href="/resume" className="bento-card bento-tile-hero">
            <div className="bento-wave-bg" aria-hidden="true">
              {WAVE_DOTS.map(({ col, dots }) => (
                <div key={col} className="bento-wave-col">
                  {Array.from({ length: dots }).map((_, idx) => (
                    <span key={idx} className="bento-wave-dot" />
                  ))}
                </div>
              ))}
            </div>

            <div className="bento-card-inner">
              <h1 className="bento-title is-dark">
                Dheeraj · tomlin7
                <br />
                Systems &amp; Kernels
              </h1>

              <div className="bento-footer is-dark">
                <span>BIT Mesra · CSE &apos;27</span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </Link>

          {/* =================================================================
              TILE 2 (Row 1, Right, 5 cols): Warm Ambient + Red Sticky Note
             ================================================================= */}
          <Link
            href="/resume#professional-experience"
            className="bento-card bento-tile-sprint"
          >
            <div className="bento-sticky-graphic" aria-hidden="true">
              <div className="bento-sticky-paper">
                <div className="bento-sticky-glyph">
                  <Cpu width={26} height={26} />
                </div>
                <span className="bento-sticky-line w-12" />
                <span className="bento-sticky-line w-8" />
              </div>
            </div>

            <div className="bento-card-inner">
              <h2 className="bento-title is-dark">
                SDE Intern at
                <br />
                Valura.Ai CTO Office
              </h2>

              <div className="bento-footer is-dark">
                <span>AI Gateway &amp; Ledgers</span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </Link>

          {/* =================================================================
              TILE 3 (Rows 2-3, Col 1, Tall): Deep Obsidian + Emerald Core
             ================================================================= */}
          <Link
            href="/projects/hiroshi-os"
            className="bento-card bento-tile-hiroshi"
          >
            <div className="bento-core-graphic" aria-hidden="true">
              <div className="bento-core-glow" />
              <div className="bento-core-chassis">
                <div className="bento-core-ring">
                  <div className="bento-core-well">
                    <span className="bento-core-dot" />
                  </div>
                </div>
                <div className="bento-core-ticks">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className="bento-card-inner">
              <h2 className="bento-title is-light">
                Hiroshi OS
                <br />
                Durable AI Engine
              </h2>

              <div className="bento-footer is-light">
                <span>Rust · SQLite · GPUIX</span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </Link>

          {/* =================================================================
              TILE 4 (Row 2, Col 2): Warm Cream + Minimal Editor AST Tab
             ================================================================= */}
          <Link
            href="/projects/biscuit"
            className="bento-card bento-tile-biscuit"
          >
            <div className="bento-editor-graphic" aria-hidden="true">
              <div className="bento-editor-pill">
                <div className="bento-editor-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="bento-editor-row">
                  <Code width={13} height={13} />
                  <span>ast.rs</span>
                </div>
              </div>
            </div>

            <div className="bento-card-inner">
              <h2 className="bento-title is-dark">
                Biscuit
                <br />
                Hackable Editor
              </h2>

              <div className="bento-footer is-dark">
                <span>Python · Tree-sitter</span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </Link>

          {/* =================================================================
              TILE 5 (Row 3, Col 2): Matte Dark Slate + Quorum Ring
             ================================================================= */}
          <Link href="/projects" className="bento-card bento-tile-quorum">
            <div className="bento-quorum-graphic" aria-hidden="true">
              <svg viewBox="0 0 120 80" fill="none">
                <circle
                  cx="60"
                  cy="40"
                  r="24"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <circle cx="60" cy="16" r="4" fill="rgba(255,255,255,0.18)" />
                <circle cx="39" cy="52" r="4" fill="rgba(255,255,255,0.14)" />
                <circle cx="81" cy="52" r="4" fill="rgba(255,255,255,0.14)" />
              </svg>
            </div>

            <div className="bento-card-inner">
              <h2 className="bento-title is-light">
                quorumkv &amp;
                <br />
                lsmstore
              </h2>

              <div className="bento-footer is-light">
                <span>Raft · WAL · Porcupine</span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </Link>

          {/* =================================================================
              TILE 6 (Rows 2-3, Col 3, Tall): Crisp Ice + GitHub Matrix
             ================================================================= */}
          <Link href="/oss" className="bento-card bento-tile-oss">
            <div className="bento-oss-graphic" aria-hidden="true">
              <div className="bento-contrib-grid">
                {CONTRIB_LEVELS.map((lvl, idx) => (
                  <span
                    key={idx}
                    className={`bento-contrib-cell lvl-${lvl}`}
                  />
                ))}
              </div>
              <div className="bento-org-row">
                <span className="bento-org-pill">
                  <GitBranch width={11} height={11} />
                  @hiroshi-os
                </span>
                <span className="bento-org-pill">@alacritty</span>
              </div>
            </div>

            <div className="bento-card-inner">
              <h2 className="bento-title is-dark">
                Open Source
                <br />
                4,766+ Commits
              </h2>

              <div className="bento-footer is-dark">
                <span>OSS &amp; Research</span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </Link>

          {/* =================================================================
              TILE 7 (Row 4, Left, 6 cols): Deep Space + Perspective Dot Rays
             ================================================================= */}
          <Link href="/terminal" className="bento-card bento-tile-terminal">
            <div className="bento-rays-graphic" aria-hidden="true">
              <svg
                viewBox="0 0 440 190"
                preserveAspectRatio="none"
                fill="none"
              >
                {RAY_ANGLES.map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const x2 = 220 + Math.tan(rad) * 210;
                  return (
                    <line
                      key={angle}
                      x1="220"
                      y1="210"
                      x2={x2}
                      y2="0"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1.2"
                      strokeDasharray="2 7"
                    />
                  );
                })}
              </svg>
            </div>

            <div className="bento-card-inner">
              <h2 className="bento-title is-light">
                Unkernel
                <br />
                Web Terminal
              </h2>

              <div className="bento-footer is-light">
                <span className="bento-footer-with-icon">
                  <Terminal width={13} height={13} />
                  pithings/unkernel
                </span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </Link>

          {/* =================================================================
              TILE 8 (Row 4, Right, 6 cols): Electric Violet Signature Block
             ================================================================= */}
          <a
            href="mailto:hello@tomlin7.com"
            className="bento-card bento-tile-violet"
          >
            <div className="bento-card-inner">
              <h2 className="bento-title is-light">
                Let&apos;s build
                <br />
                durable systems
              </h2>

              <div className="bento-footer is-light">
                <span>hello@tomlin7.com</span>
                <ArrowRight width={16} height={16} className="bento-arrow" />
              </div>
            </div>
          </a>
        </div>
      </main>
    </div>
  );
}
