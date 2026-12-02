"use client";

import Link from "next/link";
import { ArrowUpRight } from "@mojilibrary/react";

export function BohemianShowcase() {
  return (
    <div className="boho-page-wrapper">
      <main id="main-content" className="boho-canvas">
        {/* Top Artisanal Print Header */}
        <header className="boho-top-ribbon">
          <span>LA BOTANIQUE · SYSTEMS</span>
          <span>BIT MESRA · CSE &apos;27</span>
        </header>

        {/* Hero: Groovy Serif + Full-Bleed Gouache Arches Print */}
        <section className="boho-hero-grid">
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

          <div className="boho-hero-print-frame">
            <img
              src="/boho/arches-botanical.webp"
              alt="Bohemian gouache arches and botanical print"
              className="boho-print-img"
            />
          </div>
        </section>

        {/* Three Art-Print Cards */}
        <section className="boho-arches-grid" aria-label="Featured works">
          <Link href="/projects/hiroshi-os" className="boho-print-card">
            <div className="boho-print-media">
              <img
                src="/boho/horizon-sun.webp"
                alt="Sunburst and botanical waves gouache print"
                className="boho-print-img"
              />
            </div>
            <div className="boho-arch-body">
              <span className="boho-card-tag">RUST · SQLITE · GPUIX</span>
              <h2 className="boho-card-title">Hiroshi OS</h2>
              <p className="boho-card-desc">
                Durable AI execution engine with replay feeds &amp; crash
                recovery.
              </p>
            </div>
          </Link>

          <Link href="/projects/biscuit" className="boho-print-card">
            <div className="boho-print-media">
              <img
                src="/boho/botanical-vase.webp"
                alt="Matisse-inspired botanical vase print"
                className="boho-print-img"
              />
            </div>
            <div className="boho-arch-body">
              <span className="boho-card-tag">TREE-SITTER · RAFT · GO</span>
              <h2 className="boho-card-title">Biscuit &amp; quorumkv</h2>
              <p className="boho-card-desc">
                Extensible AST code editor &amp; linearizable consensus store.
              </p>
            </div>
          </Link>

          <Link href="/oss" className="boho-print-card">
            <div className="boho-print-media">
              <img
                src="/boho/linocut-sun.webp"
                alt="Sage green linocut botanical print"
                className="boho-print-img"
              />
            </div>
            <div className="boho-arch-body">
              <span className="boho-card-tag">4,766+ COMMITS · OSS</span>
              <h2 className="boho-card-title">Open Source</h2>
              <p className="boho-card-desc">
                Maintainer &amp; contributor across @hiroshi-os, Zulip &amp;
                KubeVirt.
              </p>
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
