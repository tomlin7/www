"use client";

import Link from "next/link";
import { ArrowUpRight } from "@mojilibrary/react";

export function BohemianShowcase() {
  return (
    <div className="boho-page-wrapper">
      <main id="main-content" className="boho-editorial-stack">
        {/* 1. HERO: Warm Terracotta & Linen Poster Block (SUN SEEKER / LA BOTANIQUE) */}
        <section className="boho-hero-banner">
          <div className="boho-hero-inner">
            <div className="boho-side-label is-left" aria-hidden="true">
              SYSTEMS · KERNELS
            </div>

            <div className="boho-hero-center">
              <span className="boho-sun-kicker">SUN SEEKER · BENGALURU</span>
              <h1 className="boho-groovy-title">
                Dheeraj
                <span className="boho-groovy-sub">tomlin7</span>
              </h1>
              <p className="boho-hero-bio">
                Building durable AI execution engines, Raft consensus stores &amp;
                hackable developer tools — currently at{" "}
                <Link
                  href="/resume#professional-experience"
                  className="boho-hero-link"
                >
                  Valura.Ai CTO&apos;s Office
                </Link>
                .
              </p>
              <div className="boho-hero-actions">
                <Link href="/projects" className="boho-btn-gold">
                  <span>Explore Work</span>
                  <ArrowUpRight width={15} height={15} />
                </Link>
                <Link href="/resume" className="boho-btn-outline">
                  <span>Resume</span>
                  <ArrowUpRight width={15} height={15} />
                </Link>
              </div>
            </div>

            <div className="boho-hero-art-wrap">
              <img
                src="/boho/arches-botanical.webp"
                alt="Bohemian gouache arches and botanical leaves"
                className="boho-hero-art-img"
              />
            </div>

            <div className="boho-side-label is-right" aria-hidden="true">
              BIT MESRA · CSE &apos;27
            </div>
          </div>
        </section>

        {/* 2. DEEP FOREST GREEN BAND: Hiroshi OS + Horizon Sun */}
        <section className="boho-band is-forest">
          <div className="boho-band-inner">
            <div className="boho-band-art">
              <img
                src="/boho/horizon-sun.webp"
                alt="Terracotta sun and forest green botanical waves"
                className="boho-band-img"
              />
            </div>
            <div className="boho-band-copy">
              <span className="boho-band-kicker">01 · RUST · SQLITE · GPUIX</span>
              <h2 className="boho-band-title">Hiroshi OS</h2>
              <p className="boho-band-desc">
                Durable AI execution engine with typed replay feeds, SQLite
                persistence, and crash recovery built from first principles.
              </p>
              <Link href="/projects/hiroshi-os" className="boho-btn-gold">
                <span>Read the story</span>
                <ArrowUpRight width={15} height={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* 3. OCHRE & SAGE SPLIT BAND: Biscuit + Open Source */}
        <section className="boho-split-band">
          <Link href="/projects/biscuit" className="boho-split-panel is-sand">
            <img
              src="/boho/botanical-vase.webp"
              alt="Matisse-inspired botanical clay vase"
              className="boho-split-img"
            />
            <div className="boho-split-copy">
              <span className="boho-band-kicker is-dark">
                02 · TREE-SITTER · RAFT · GO
              </span>
              <h2 className="boho-split-title">Biscuit &amp; quorumkv</h2>
              <p className="boho-split-desc">
                Extensible AST code editor paired with a linearizable Raft
                consensus key-value store.
              </p>
            </div>
          </Link>

          <Link href="/oss" className="boho-split-panel is-sage">
            <img
              src="/boho/linocut-sun.webp"
              alt="Sage green linocut botanical sunburst"
              className="boho-split-img"
            />
            <div className="boho-split-copy">
              <span className="boho-band-kicker is-light">
                03 · 4,766+ COMMITS · OSS
              </span>
              <h2 className="boho-split-title is-light">Open Source</h2>
              <p className="boho-split-desc is-light">
                Maintaining biscuit &amp; cupcake, plus upstream PRs to Zulip,
                prometheus-operator &amp; KubeVirt.
              </p>
            </div>
          </Link>
        </section>

        {/* 4. ESPRESSO & MARIGOLD FOOTER BAND */}
        <footer className="boho-espresso-footer">
          <div className="boho-footer-inner">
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
          </div>
        </footer>
      </main>
    </div>
  );
}
