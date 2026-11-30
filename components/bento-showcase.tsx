"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Terminal } from "@mojilibrary/react";
import { SKELETON_CONTENT } from "@/lib/content-skeleton";

export function BentoShowcase() {
  return (
    <div className="bento-page-wrapper">
      <main className="bento-container" id="main-content">
        <div className="bento-grid">
          {/* =================================================================
              1. HERO IDENTITY CARD (Top-Left, 2 Columns Wide)
             ================================================================= */}
          <div className="bento-card bento-hero-card">
            <div className="bento-card-inner">
              <div className="bento-status-badge">
                <span className="bento-pulse-dot" />
                <span>Valura.Ai CTO&apos;s Office · SDE Intern</span>
              </div>

              <h1 className="bento-hero-name">
                Hey, I&apos;m {SKELETON_CONTENT.author.name}.
              </h1>

              <p className="bento-hero-role">
                Systems &amp; Software Engineer.
              </p>

              <p className="bento-hero-bio">
                {SKELETON_CONTENT.author.shortBio}
              </p>

              <div className="bento-social-chips">
                {SKELETON_CONTENT.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="bento-social-chip"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight width={12} height={12} />
                  </a>
                ))}
              </div>

              <div className="bento-bottom-row">
                <span className="bento-bottom-label">Bengaluru / Ranchi</span>
                <Link
                  href="/resume"
                  className="bento-arrow-btn"
                  aria-label="View full resume"
                >
                  <ArrowRight width={14} height={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================
              2. STICKY NOTE / ACTIVE SPRINT CARD (Top-Right-1, 1 Column)
             ================================================================= */}
          <div className="bento-card bento-sticky-card">
            <div className="bento-card-inner">
              <span className="bento-kicker-tag">Active Sprint</span>

              <div className="bento-sticky-note">
                <div className="sticky-pin-tape" />
                <p className="sticky-note-text">
                  Building internal AI gateway infrastructure &amp; test
                  scaffolding for payment ledger workflows.
                </p>
                <span className="sticky-author">@Valura.Ai CTO Office</span>
              </div>

              <div className="bento-bottom-row">
                <span className="bento-bottom-label">CTO&apos;s Office</span>
                <Link
                  href="/resume#professional-experience"
                  className="bento-arrow-btn"
                  aria-label="View work experience"
                >
                  <ArrowRight width={14} height={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================
              3. TELEMETRY / FREQUENCY EQUALIZER CARD (Top-Right-2, 1 Column)
             ================================================================= */}
          <div className="bento-card bento-telemetry-card">
            <div className="bento-card-inner">
              <span className="bento-kicker-tag">Telemetry</span>
              <h3 className="bento-card-heading">
                Verified Consensus &amp; Memory Stores
              </h3>

              {/* Minimal SVG Equalizer / Frequency Spectrum Graph */}
              <div className="bento-equalizer-graphic" aria-hidden="true">
                <svg
                  viewBox="0 0 200 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="bento-eq-svg"
                >
                  <line x1="10" y1="50" x2="10" y2="25" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="22" y1="50" x2="22" y2="15" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="34" y1="50" x2="34" y2="35" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="46" y1="50" x2="46" y2="8" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
                  <line x1="58" y1="50" x2="58" y2="20" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
                  <line x1="70" y1="50" x2="70" y2="40" stroke="#a5b4fc" strokeWidth="3" strokeLinecap="round" />
                  <line x1="82" y1="50" x2="82" y2="12" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="94" y1="50" x2="94" y2="28" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
                  <line x1="106" y1="50" x2="106" y2="18" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
                  <line x1="118" y1="50" x2="118" y2="38" stroke="#a5b4fc" strokeWidth="3" strokeLinecap="round" />
                  <line x1="130" y1="50" x2="130" y2="14" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="142" y1="50" x2="142" y2="30" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
                  <line x1="154" y1="50" x2="154" y2="22" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
                  <line x1="166" y1="50" x2="166" y2="42" stroke="#a5b4fc" strokeWidth="3" strokeLinecap="round" />
                  <line x1="178" y1="50" x2="178" y2="10" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="190" y1="50" x2="190" y2="32" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>

              <p className="bento-sub-metric">
                500/500 Porcupine linear histories passed
              </p>

              <div className="bento-bottom-row">
                <span className="bento-bottom-label">Raft &amp; WAL Engines</span>
                <Link
                  href="/projects"
                  className="bento-arrow-btn"
                  aria-label="View systems projects"
                >
                  <ArrowRight width={14} height={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================
              4. HARDWARE CYLINDER DEVICE CARD (Tall, 1 Col, 2 Rows)
             ================================================================= */}
          <div className="bento-card bento-cylinder-card">
            <div className="bento-card-inner">
              <span className="bento-kicker-tag">Kernel Engine</span>
              <h3 className="bento-card-heading">Hiroshi OS</h3>
              <p className="bento-card-desc">
                Durable AI execution engine in Rust, SQLite &amp; GPUIX with
                replay feeds and crash recovery.
              </p>

              <div className="bento-image-frame">
                <img
                  src="/bento/device-cylinder.jpg"
                  alt="Hiroshi OS dark matte hardware device with glowing emerald LED ring"
                  className="bento-cylinder-img"
                  loading="lazy"
                />
              </div>

              <div className="bento-bottom-row">
                <span className="bento-bottom-label">Rust / GPUIX / SQLite</span>
                <Link
                  href="/projects/hiroshi-os"
                  className="bento-arrow-btn"
                  aria-label="Explore Hiroshi OS"
                >
                  <ArrowRight width={14} height={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================
              5. BISCUIT CODE EDITOR CARD (Center, 1 Column)
             ================================================================= */}
          <div className="bento-card bento-editor-card">
            <div className="bento-card-inner">
              <span className="bento-kicker-tag">Developer Ergonomics</span>
              <h3 className="bento-card-heading">Biscuit Editor</h3>

              {/* Code window mockup */}
              <div className="bento-code-window" aria-hidden="true">
                <div className="code-window-top">
                  <span className="code-dot red" />
                  <span className="code-dot yellow" />
                  <span className="code-dot green" />
                  <span className="code-file-tab">editor.rs</span>
                </div>
                <pre className="code-window-pre">
                  <code>
                    <span className="token-fn">pub fn</span>{" "}
                    <span className="token-name">parse_ast</span>(src: &amp;str) -&gt; Tree &#123;{"\n"}
                    {"  "}ts::parse(src, &amp;LANG_RUST){"\n"}
                    &#125;
                  </code>
                </pre>
              </div>

              <p className="bento-card-desc">
                Hackable code editor with Tree-sitter AST navigation and plugin
                tooling.
              </p>

              <div className="bento-bottom-row">
                <span className="bento-bottom-label">Tree-sitter / Python</span>
                <Link
                  href="/projects/biscuit"
                  className="bento-arrow-btn"
                  aria-label="Explore Biscuit Editor"
                >
                  <ArrowRight width={14} height={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================
              6. RETRO HANDHELD DEV GADGET CARD (Center-Right, 1 Column)
             ================================================================= */}
          <div className="bento-card bento-handheld-card">
            <div className="bento-card-inner">
              <span className="bento-kicker-tag">Distributed Systems</span>
              <h3 className="bento-card-heading">hookrelay &amp; quorumkv</h3>

              <div className="bento-image-frame bento-handheld-frame">
                <img
                  src="/bento/device-handheld.jpg"
                  alt="Translucent blue handheld developer console in dark studio"
                  className="bento-handheld-img"
                  loading="lazy"
                />
              </div>

              <p className="bento-card-desc">
                Signed webhook delivery with retries, dead-letter queue, and Raft
                key-value consensus.
              </p>

              <div className="bento-bottom-row">
                <span className="bento-bottom-label">Go / PostgreSQL / Raft</span>
                <Link
                  href="/projects"
                  className="bento-arrow-btn"
                  aria-label="View distributed systems projects"
                >
                  <ArrowRight width={14} height={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================
              7. ACADEMIC & RESEARCH LEDGER (Middle-Right, 1 Col, 2 Rows)
             ================================================================= */}
          <div className="bento-card bento-academic-card">
            <div className="bento-card-inner">
              <span className="bento-kicker-tag">Pedigree</span>
              <h3 className="bento-card-heading">BIT Mesra &amp; NIT Calicut</h3>

              <div className="bento-academic-detail">
                <div className="academic-item">
                  <span className="academic-badge">B.Tech in CSE</span>
                  <h4>Birla Institute of Technology, Mesra</h4>
                  <p className="academic-meta">2023 – 2027 · CGPA 8.44 / 10</p>
                </div>

                <div className="academic-item">
                  <span className="academic-badge">Research Intern</span>
                  <h4>NIT Calicut · Computer Engineering</h4>
                  <p className="academic-desc">
                    Spatial/temporal CNN-Transformer hybrids in PyTorch for raw
                    EEG classification with 5-fold cross validation.
                  </p>
                </div>
              </div>

              <div className="bento-bottom-row">
                <span className="bento-bottom-label">Academic Record</span>
                <Link
                  href="/resume#education"
                  className="bento-arrow-btn"
                  aria-label="View education credentials"
                >
                  <ArrowRight width={14} height={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================================
              8. UNKERNEL TERMINAL / GENERATIVE RAYS (Bottom-Left, 2 Columns)
             ================================================================= */}
          <div className="bento-card bento-terminal-card">
            <div className="bento-card-inner">
              {/* Radiating Perspective Lines Graphic */}
              <div className="bento-rays-bg" aria-hidden="true">
                <svg
                  viewBox="0 0 400 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="bento-rays-svg"
                >
                  <line x1="200" y1="160" x2="20" y2="0" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="1.2" />
                  <line x1="200" y1="160" x2="60" y2="0" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1.2" />
                  <line x1="200" y1="160" x2="110" y2="0" stroke="rgba(99, 102, 241, 0.35)" strokeWidth="1.2" />
                  <line x1="200" y1="160" x2="160" y2="0" stroke="rgba(99, 102, 241, 0.45)" strokeWidth="1.2" />
                  <line x1="200" y1="160" x2="200" y2="0" stroke="rgba(129, 140, 248, 0.6)" strokeWidth="1.5" />
                  <line x1="200" y1="160" x2="240" y2="0" stroke="rgba(99, 102, 241, 0.45)" strokeWidth="1.2" />
                  <line x1="200" y1="160" x2="290" y2="0" stroke="rgba(99, 102, 241, 0.35)" strokeWidth="1.2" />
                  <line x1="200" y1="160" x2="340" y2="0" stroke="rgba(99, 102, 241, 0.3)" strokeWidth="1.2" />
                  <line x1="200" y1="160" x2="380" y2="0" stroke="rgba(99, 102, 241, 0.25)" strokeWidth="1.2" />
                </svg>
              </div>

              <div className="bento-terminal-content">
                <span className="bento-kicker-tag">Live Shell Environment</span>
                <h3 className="bento-card-heading">Unkernel Web Terminal</h3>
                <p className="bento-card-desc">
                  Explore my interactive in-browser micro-terminal instance with
                  native system commands, filesystem inspection, and tool feeds.
                </p>

                <div className="bento-bottom-row">
                  <span className="bento-bottom-label">
                    pithings/unkernel instance
                  </span>
                  <Link
                    href="/terminal"
                    className="bento-arrow-btn"
                    aria-label="Launch unkernel terminal"
                  >
                    <Terminal width={14} height={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================================
              9. SOLID ELECTRIC PURPLE ACCENT CARD (Bottom-Right, 2 Columns)
             ================================================================= */}
          <div className="bento-card bento-accent-purple-card">
            <div className="bento-card-inner">
              <span className="bento-kicker-tag is-light">Collaboration</span>
              <h3 className="bento-purple-heading">
                Let&apos;s build durable, fast, fault-tolerant systems.
              </h3>
              <p className="bento-purple-desc">
                Open to discussions on systems programming, operating system
                kernels, distributed consensus, and developer tooling.
              </p>

              <div className="bento-bottom-row">
                <a
                  href="mailto:hello@tomlin7.com"
                  className="bento-purple-email"
                >
                  hello@tomlin7.com
                </a>
                <a
                  href="mailto:hello@tomlin7.com"
                  className="bento-arrow-btn is-white"
                  aria-label="Send email"
                >
                  <ArrowRight width={14} height={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
