"use client";

import Link from "next/link";
import { ArrowUpRight } from "@mojilibrary/react";
import { BohemianBackdrop } from "@/components/boho-decor";

export function BohemianShowcase() {
  return (
    <div className="boho-page-wrapper">
      <BohemianBackdrop variant="home" />

      <main id="main-content" className="boho-canvas">
        {/* Top Artisanal Print Header */}
        <header className="boho-top-ribbon">
          <span>LA BOTANIQUE · SYSTEMS</span>
          <span>BIT MESRA · CSE &apos;27</span>
        </header>

        {/* Hero: Full-Canvas Editorial Typography + Floating Gouache Arches */}
        <section className="boho-hero-open">
          <div className="boho-hero-copy">
            <span className="boho-kicker">SUN SEEKER · BENGALURU</span>
            <h1 className="boho-hero-title">
              Dheeraj <span className="boho-italic">tomlin7</span>
            </h1>
            <p className="boho-hero-sub">
              Crafting durable execution engines, Raft consensus stores &amp;
              hackable developer tools — currently at{" "}
              <Link
                href="/resume#professional-experience"
                className="boho-inline-link"
              >
                Valura.Ai CTO&apos;s Office
              </Link>
              .
            </p>
            <div className="boho-hero-actions">
              <Link href="/projects" className="boho-pill-btn is-terracotta">
                <span>Explore Work</span>
                <ArrowUpRight width={15} height={15} />
              </Link>
              <Link href="/resume" className="boho-pill-btn">
                <span>Curriculum Vitae</span>
                <ArrowUpRight width={15} height={15} />
              </Link>
            </div>
          </div>

          <div className="boho-hero-art-bleed" aria-hidden="true">
            <img
              src="/boho/cutout-arches.png"
              alt=""
              className="boho-bleed-img"
            />
          </div>
        </section>

        {/* Flowing Editorial Works (Zero Cards / Zero Cells) */}
        <section className="boho-flow-works" aria-label="Featured works">
          <Link href="/projects/hiroshi-os" className="boho-flow-row">
            <div className="boho-flow-art">
              <img
                src="/boho/cutout-horizon-sun.png"
                alt=""
                className="boho-bleed-img is-sm"
              />
            </div>
            <div className="boho-flow-copy">
              <span className="boho-card-tag">01 · RUST · SQLITE · GPUIX</span>
              <h2 className="boho-flow-title">Hiroshi OS</h2>
              <p className="boho-flow-desc">
                Durable AI execution engine with typed replay feeds, SQLite
                persistence, and crash recovery built from first principles.
              </p>
              <span className="boho-flow-link">
                Read story <ArrowUpRight width={14} height={14} />
              </span>
            </div>
          </Link>

          <Link href="/projects/biscuit" className="boho-flow-row is-reversed">
            <div className="boho-flow-art">
              <img
                src="/boho/botanical-vase.webp"
                alt=""
                className="boho-bleed-img is-sm"
              />
            </div>
            <div className="boho-flow-copy">
              <span className="boho-card-tag">02 · TREE-SITTER · RAFT · GO</span>
              <h2 className="boho-flow-title">Biscuit &amp; quorumkv</h2>
              <p className="boho-flow-desc">
                Extensible AST code editor paired with a linearizable Raft
                consensus key-value store verified with Porcupine.
              </p>
              <span className="boho-flow-link">
                Read story <ArrowUpRight width={14} height={14} />
              </span>
            </div>
          </Link>

          <Link href="/oss" className="boho-flow-row">
            <div className="boho-flow-art">
              <img
                src="/boho/cutout-linocut.png"
                alt=""
                className="boho-bleed-img is-sm"
              />
            </div>
            <div className="boho-flow-copy">
              <span className="boho-card-tag">03 · 4,766+ COMMITS · OSS</span>
              <h2 className="boho-flow-title">Open Source &amp; Research</h2>
              <p className="boho-flow-desc">
                Maintaining biscuit &amp; cupcake, plus upstream pull requests
                to Zulip, prometheus-operator &amp; KubeVirt.
              </p>
              <span className="boho-flow-link">
                Explore OSS <ArrowUpRight width={14} height={14} />
              </span>
            </div>
          </Link>
        </section>

        {/* Soulful Editorial Footer */}
        <footer className="boho-footer">
          <span className="boho-footer-brand">Galerie Tomlin · 2026</span>
          <div className="boho-footer-links">
            <Link href="/journal">Journal</Link>
            <span>·</span>
            <Link href="/blog">Blog</Link>
            <span>·</span>
            <Link href="/misc">Misc</Link>
            <span>·</span>
            <a href="mailto:hello@tomlin7.com">hello@tomlin7.com</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
