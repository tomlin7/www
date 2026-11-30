"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Code,
  Cpu,
  GitBranch,
  Lock,
  Terminal,
} from "@mojilibrary/react";

export function RebusShowcase() {
  return (
    <div className="rebus-page-wrapper">
      <main className="rebus-poster" id="main-content">
        <header className="rebus-top-meta">
          <span>TOMLIN7.COM · BENGALURU / RANCHI</span>
          <span>BIT MESRA · CSE &apos;27</span>
        </header>

        <section className="rebus-statement" aria-label="Introduction">
          <p className="rebus-giant-copy">
            I&apos;m{" "}
            <Link href="/resume" className="rebus-word-link">
              Dheeraj
            </Link>{" "}
            <span className="rebus-sticker rebus-oval-stamp" aria-hidden="true">
              <span>@tomlin7</span>
              <small>SYS · ENG</small>
            </span>{" "}
            building{" "}
            <Link href="/projects/hiroshi-os" className="rebus-serif-word">
              Hiroshi
            </Link>{" "}
            <span className="rebus-sticker rebus-picto-dark" aria-hidden="true">
              <Cpu width={32} height={32} />
            </span>{" "}
            OS, a durable{" "}
            <span className="rebus-sticker rebus-picto-lock" aria-hidden="true">
              <Lock width={28} height={28} />
            </span>{" "}
            AI execution engine in Rust &amp; SQLite. Currently{" "}
            <Link
              href="/resume#professional-experience"
              className="rebus-sticker rebus-ticket-sticker"
              title="Valura.Ai CTO Office"
            >
              <span>VALURA.AI</span>
              <small>CTO OFFICE</small>
            </Link>{" "}
            interning on payment{" "}
            <span className="rebus-sticker rebus-barcode-sticker" aria-hidden="true">
              <svg viewBox="0 0 64 34" fill="none">
                <rect x="2" y="2" width="3" height="30" fill="#121212" />
                <rect x="8" y="2" width="1.5" height="30" fill="#121212" />
                <rect x="12" y="2" width="4" height="30" fill="#121212" />
                <rect x="19" y="2" width="2" height="30" fill="#121212" />
                <rect x="24" y="2" width="5" height="30" fill="#121212" />
                <rect x="32" y="2" width="2" height="30" fill="#121212" />
                <rect x="37" y="2" width="3.5" height="30" fill="#121212" />
                <rect x="43" y="2" width="1.5" height="30" fill="#121212" />
                <rect x="48" y="2" width="4" height="30" fill="#121212" />
                <rect x="55" y="2" width="2" height="30" fill="#121212" />
                <rect x="60" y="2" width="2.5" height="30" fill="#121212" />
              </svg>
            </span>{" "}
            ledgers — and shipping{" "}
            <span className="rebus-sticker rebus-cascade-sticker" aria-hidden="true">
              <svg viewBox="0 0 68 42" fill="none">
                <rect x="2" y="2" width="24" height="24" fill="#f4f1ea" stroke="#121212" strokeWidth="1.6" />
                <rect x="11" y="6" width="24" height="24" fill="#f4f1ea" stroke="#121212" strokeWidth="1.6" />
                <rect x="20" y="10" width="24" height="24" fill="#f4f1ea" stroke="#121212" strokeWidth="1.6" />
                <rect x="29" y="14" width="24" height="24" fill="#f4f1ea" stroke="#121212" strokeWidth="1.6" />
              </svg>
            </span>{" "}
            <Link href="/projects/biscuit" className="rebus-serif-word">
              Biscuit
            </Link>{" "}
            <span className="rebus-sticker rebus-picto-code" aria-hidden="true">
              <Code width={28} height={28} />
            </span>{" "}
            editor,{" "}
            <Link href="/projects" className="rebus-word-link">
              quorumkv
            </Link>{" "}
            <span className="rebus-sticker rebus-quorum-sticker" aria-hidden="true">
              <svg viewBox="0 0 48 40" fill="none">
                <circle cx="24" cy="9" r="5" fill="#121212" />
                <circle cx="10" cy="30" r="5" fill="#121212" />
                <circle cx="38" cy="30" r="5" fill="#121212" />
                <line x1="24" y1="9" x2="10" y2="30" stroke="#121212" strokeWidth="2" />
                <line x1="24" y1="9" x2="38" y2="30" stroke="#121212" strokeWidth="2" />
                <line x1="10" y1="30" x2="38" y2="30" stroke="#121212" strokeWidth="2" />
              </svg>
            </span>{" "}
            &amp;{" "}
            <Link href="/oss" className="rebus-sticker rebus-green-badge">
              <GitBranch width={18} height={18} />
              <span>4,766+</span>
            </Link>{" "}
            open-source commits{" "}
            <span className="rebus-sticker rebus-chili-sticker" aria-hidden="true">
              <svg viewBox="0 0 64 36" fill="none">
                <path
                  d="M12 22C22 28 42 26 54 12C56 10 58 12 56 16C48 31 24 35 9 27C6 25 8 20 12 22Z"
                  fill="#dc2626"
                  stroke="#ffffff"
                  strokeWidth="3"
                />
                <path
                  d="M12 22C22 28 42 26 54 12C56 10 58 12 56 16C48 31 24 35 9 27C6 25 8 20 12 22Z"
                  fill="#dc2626"
                />
                <path
                  d="M53 12C54 7 58 5 61 6"
                  stroke="#15803d"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            tight.
          </p>
        </section>

        <footer className="rebus-bottom-bar">
          <div className="rebus-action-links">
            <Link href="/projects" className="rebus-pill-action">
              <span>Projects</span>
              <ArrowUpRight width={14} height={14} />
            </Link>
            <Link href="/oss" className="rebus-pill-action">
              <span>OSS</span>
              <ArrowUpRight width={14} height={14} />
            </Link>
            <Link href="/journal" className="rebus-pill-action">
              <span>Journal</span>
              <ArrowUpRight width={14} height={14} />
            </Link>
            <Link href="/terminal" className="rebus-pill-action is-ink">
              <Terminal width={14} height={14} />
              <span>Unkernel</span>
            </Link>
          </div>
          <a href="mailto:hello@tomlin7.com" className="rebus-brand-mark">
            hello@tomlin7.com
          </a>
        </footer>
      </main>
    </div>
  );
}
