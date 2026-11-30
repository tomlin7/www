"use client";

import Link from "next/link";
import { ArrowUpRight, Code, GitBranch, Lock, Terminal } from "@mojilibrary/react";
import {
  StickerBarcode,
  StickerCascade,
  StickerChili,
  StickerCoffee,
  StickerOvalStamp,
  StickerPackageBox,
  StickerQuorum,
  StickerTerminalChip,
  StickerTicket,
} from "@/components/rebus-stickers";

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
            <StickerOvalStamp top="@tomlin7" bottom="SYS · ENG" />{" "}
            building{" "}
            <Link href="/projects/hiroshi-os" className="rebus-serif-word">
              Hiroshi
            </Link>{" "}
            <StickerTerminalChip /> OS, a durable{" "}
            <span className="rebus-sticker rebus-picto-lock" aria-hidden="true">
              <Lock width={26} height={26} />
            </span>{" "}
            AI engine in Rust &amp; SQLite. Currently{" "}
            <Link
              href="/resume#professional-experience"
              className="rebus-sticker-link"
              title="Valura.Ai CTO Office"
            >
              <StickerTicket top="VALURA.AI" bottom="CTO OFFICE" />
            </Link>{" "}
            interning on payment <StickerBarcode /> ledgers — shipping{" "}
            <StickerCascade />{" "}
            <Link href="/projects/biscuit" className="rebus-serif-word">
              Biscuit
            </Link>{" "}
            <span className="rebus-sticker rebus-picto-code" aria-hidden="true">
              <Code width={26} height={26} />
            </span>{" "}
            &amp;{" "}
            <Link href="/projects" className="rebus-word-link">
              quorumkv
            </Link>{" "}
            <StickerQuorum /> with <StickerPackageBox />{" "}
            <Link href="/oss" className="rebus-sticker rebus-green-badge">
              <GitBranch width={16} height={16} />
              <span>4,766+</span>
            </Link>{" "}
            commits <StickerCoffee /> and{" "}
            <StickerChili /> tight tooling.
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
