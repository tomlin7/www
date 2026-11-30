"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code, Eye } from "@mojilibrary/react";
import { useSkin } from "@/components/skin-provider";
import { SKELETON_CONTENT } from "@/lib/content-skeleton";
import { SkinMoodboardModal } from "@/components/skin-moodboard-modal";
import { SKINS } from "@/lib/skins";

export function SkinGraphicShowcase() {
  const { skin, setSkinByIndex } = useSkin();
  const [activePosterIdx, setActivePosterIdx] = useState(0);
  const [isMoodboardOpen, setIsMoodboardOpen] = useState(false);
  const [stripView, setStripView] = useState(false);

  const activePoster = skin.posters[activePosterIdx] || skin.heroImage;

  const handleSelectSkinId = (skinId: string) => {
    const idx = SKINS.findIndex((s) => s.id === skinId);
    if (idx >= 0) {
      setSkinByIndex(idx);
      setActivePosterIdx(0);
      setStripView(false);
    }
  };

  const currentPosterDisplay = stripView ? skin.stripImage : activePoster;

  // Render poster controls
  const renderPosterControls = () => (
    <div className="showcase-controls-bar">
      <div className="showcase-thumb-group" role="tablist" aria-label="Poster studies">
        {skin.posters.map((p, idx) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={!stripView && activePosterIdx === idx}
            className={`showcase-thumb-btn${!stripView && activePosterIdx === idx ? " is-active" : ""}`}
            style={
              !stripView && activePosterIdx === idx
                ? { borderColor: skin.accent, color: skin.accent }
                : undefined
            }
            onClick={() => {
              setStripView(false);
              setActivePosterIdx(idx);
            }}
            title={`View Study 0${idx + 1}`}
          >
            0{idx + 1}
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={stripView}
          className={`showcase-thumb-btn showcase-strip-tab${stripView ? " is-active" : ""}`}
          style={stripView ? { borderColor: skin.accent, color: skin.accent } : undefined}
          onClick={() => setStripView(true)}
          title="View full 4-panel composite strip"
        >
          STRIP
        </button>
      </div>

      <button
        type="button"
        className="showcase-moodboard-trigger"
        style={{ borderColor: skin.accent }}
        onClick={() => setIsMoodboardOpen(true)}
      >
        <Eye width={14} height={14} />
        <span>MOODBOARD</span>
      </button>
    </div>
  );

  // Render common project list
  const renderProjects = (compact = false) => (
    <div className={`showcase-projects-list${compact ? " is-compact" : ""}`}>
      {SKELETON_CONTENT.featuredProjects.map((proj) => (
        <article key={proj.slug} className="showcase-project-card">
          <div className="showcase-project-head">
            <div>
              <h3 className="showcase-project-title">
                <Link href={proj.href}>{proj.title}</Link>
              </h3>
              <p className="showcase-project-sub">{proj.subtitle}</p>
            </div>
            <div className="showcase-project-links">
              {proj.github && (
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="showcase-proj-link"
                  aria-label={`${proj.title} GitHub repo`}
                >
                  <Code width={14} height={14} />
                </a>
              )}
              <Link
                href={proj.href}
                className="showcase-proj-link"
                aria-label={`${proj.title} page`}
              >
                <ArrowUpRight width={14} height={14} />
              </Link>
            </div>
          </div>
          <p className="showcase-project-desc">{proj.description}</p>
          <div className="showcase-project-tech">
            {proj.tech.map((t) => (
              <span key={t} className="showcase-tech-tag">
                {t}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );

  // Render common career and bio block
  const renderBioAndExperience = () => (
    <div className="showcase-experience-block">
      <div className="showcase-role-item is-current">
        <div className="showcase-role-meta">
          <span className="showcase-role-title">{SKELETON_CONTENT.currentRole.role}</span>
          <span className="showcase-role-company">
            <Link href={SKELETON_CONTENT.currentRole.href}>
              {SKELETON_CONTENT.currentRole.company}
            </Link>
          </span>
          <span className="showcase-role-period">{SKELETON_CONTENT.currentRole.period}</span>
        </div>
        <p className="showcase-role-desc">{SKELETON_CONTENT.currentRole.description}</p>
      </div>

      <div className="showcase-prev-roles">
        <span className="showcase-section-kicker">PREVIOUS WORK &amp; RESEARCH</span>
        {SKELETON_CONTENT.previousRoles.map((r) => (
          <div key={r.company} className="showcase-role-item is-prev">
            <div className="showcase-role-meta">
              <span className="showcase-role-title">{r.role}</span>
              <span className="showcase-role-company">
                <Link href={r.href}>{r.company}</Link>
              </span>
              <span className="showcase-role-period">{r.period}</span>
            </div>
            <p className="showcase-role-desc">{r.description}</p>
          </div>
        ))}
      </div>
    </div>
  );

  // Render social links
  const renderSocials = () => (
    <div className="showcase-social-row">
      {SKELETON_CONTENT.socials.map((s, idx) => (
        <span key={s.label} className="showcase-social-item">
          {idx > 0 && <span className="showcase-social-slash"> / </span>}
          <a
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            {s.label}
          </a>
        </span>
      ))}
    </div>
  );

  // Render style telemetry plaque
  const renderStylePlaque = () => (
    <aside className="showcase-style-plaque" style={{ borderColor: skin.accent }}>
      <div className="plaque-top">
        <span
          className="plaque-badge"
          style={{ backgroundColor: skin.accent, color: skin.isDark ? "#09090b" : "#ffffff" }}
        >
          {skin.badge}
        </span>
        <span className="plaque-freq">FM {String(skin.number).padStart(2, "0")}</span>
      </div>
      <h4 className="plaque-style-name">{skin.name}</h4>
      <p className="plaque-tagline">{skin.tagline}</p>
      <div className="plaque-details">
        <div className="plaque-line">
          <span className="plaque-lbl">ARCHETYPE:</span>
          <span className="plaque-val">{skin.layout}</span>
        </div>
        <div className="plaque-line">
          <span className="plaque-lbl">ELEMENTS:</span>
          <span className="plaque-val">{skin.coreElements}</span>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <main
        className={`skin-showcase-container layout-${skin.layout} skin-${skin.id}`}
        id="main-content"
      >
        {/* =================================================================
            1. SPLIT-POSTER LAYOUT
           ================================================================= */}
        {skin.layout === "split-poster" && (
          <div className="layout-split-grid">
            {/* Visual Poster Frame */}
            <div className="split-visual-col">
              <div
                className="showcase-poster-frame"
                style={{
                  boxShadow: `0 20px 40px -15px ${skin.accent}33`,
                  borderColor: skin.accent,
                }}
              >
                <div className="showcase-poster-header">
                  <span className="showcase-poster-badge">{skin.badge}</span>
                  <span className="showcase-poster-tag">
                    {stripView ? "COMPOSITE STRIP" : `POSTER 0${activePosterIdx + 1} / 04`}
                  </span>
                </div>
                <div className="showcase-poster-img-box">
                  <img
                    src={currentPosterDisplay}
                    alt={`${skin.name} graphic design poster`}
                    className="showcase-poster-img"
                    loading="eager"
                  />
                </div>
                {renderPosterControls()}
              </div>

              {renderStylePlaque()}
            </div>

            {/* Dheeraj Profile & Engineering Work */}
            <div className="split-content-col">
              <header className="showcase-hero-header">
                <div className="showcase-title-row">
                  <h1 className="showcase-hero-title">
                    Hey, I&apos;m {SKELETON_CONTENT.author.name}.
                  </h1>
                </div>
                <p className="showcase-hero-role">{SKELETON_CONTENT.author.title}.</p>
                <p className="showcase-hero-sub">
                  At{" "}
                  <Link href={SKELETON_CONTENT.currentRole.href}>
                    {SKELETON_CONTENT.currentRole.company}
                  </Link>
                  . Previously{" "}
                  <Link href="/resume#professional-experience">OZI</Link> and{" "}
                  <Link href="/resume#research-experience">NIT Calicut</Link>.
                </p>
                <p className="showcase-hero-bio">{SKELETON_CONTENT.author.shortBio}</p>
                {renderSocials()}
              </header>

              <section className="showcase-section">
                <div className="showcase-section-header">
                  <span className="showcase-section-kicker">FEATURED SYSTEMS</span>
                  <Link href="/projects" className="showcase-view-all">
                    <span>All projects</span>
                    <ArrowRight width={13} height={13} />
                  </Link>
                </div>
                {renderProjects()}
              </section>

              <section className="showcase-section">
                <div className="showcase-section-header">
                  <span className="showcase-section-kicker">EXPERIENCE LEDGER</span>
                  <Link href="/resume" className="showcase-view-all">
                    <span>Full resume</span>
                    <ArrowRight width={13} height={13} />
                  </Link>
                </div>
                {renderBioAndExperience()}
              </section>
            </div>
          </div>
        )}

        {/* =================================================================
            2. BENTO-GRID LAYOUT
           ================================================================= */}
        {skin.layout === "bento-grid" && (
          <div className="layout-bento-grid">
            {/* Bento 1: Identity */}
            <div className="bento-card bento-card-identity">
              <div className="bento-card-header">
                <span className="bento-chip" style={{ color: skin.accent }}>
                  CORE IDENTIFIER
                </span>
                <span className="bento-badge">{skin.badge}</span>
              </div>
              <h1 className="bento-title">Hey, I&apos;m {SKELETON_CONTENT.author.name}.</h1>
              <p className="bento-subtitle">{SKELETON_CONTENT.author.title}</p>
              <p className="bento-text">{SKELETON_CONTENT.author.shortBio}</p>
              <div className="bento-status-pill">
                <span className="bento-status-dot" style={{ backgroundColor: skin.accent }} />
                <span>Building Hiroshi OS &amp; biscuit</span>
              </div>
              {renderSocials()}
            </div>

            {/* Bento 2: Poster Graphic Exhibit */}
            <div className="bento-card bento-card-poster">
              <div className="bento-card-header">
                <span className="bento-chip" style={{ color: skin.accent }}>
                  STYLE FM {String(skin.number).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="bento-open-moodboard"
                  onClick={() => setIsMoodboardOpen(true)}
                  aria-label="Inspect moodboard"
                >
                  <Eye width={13} height={13} />
                  <span>MOODBOARD</span>
                </button>
              </div>
              <div className="bento-poster-wrap">
                <img
                  src={currentPosterDisplay}
                  alt={`${skin.name} graphic artwork`}
                  className="bento-poster-img"
                  loading="eager"
                />
              </div>
              {renderPosterControls()}
            </div>

            {/* Bento 3: Featured Projects */}
            <div className="bento-card bento-card-projects">
              <div className="bento-card-header">
                <span className="bento-chip" style={{ color: skin.accent }}>
                  FEATURED CODE
                </span>
                <Link href="/projects" className="showcase-view-all">
                  <span>View all</span>
                  <ArrowRight width={12} height={12} />
                </Link>
              </div>
              {renderProjects(true)}
            </div>

            {/* Bento 4: Career & Research */}
            <div className="bento-card bento-card-career">
              <div className="bento-card-header">
                <span className="bento-chip" style={{ color: skin.accent }}>
                  TRACK RECORD
                </span>
                <Link href="/resume" className="showcase-view-all">
                  <span>Resume</span>
                  <ArrowRight width={12} height={12} />
                </Link>
              </div>
              {renderBioAndExperience()}
            </div>

            {/* Bento 5: Style Telemetry */}
            <div className="bento-card bento-card-telemetry">
              <div className="bento-card-header">
                <span className="bento-chip" style={{ color: skin.accent }}>
                  DESIGN TELEMETRY
                </span>
                <span className="bento-hex">{skin.accent}</span>
              </div>
              <h4 className="bento-style-title">{skin.name}</h4>
              <p className="bento-style-desc">{skin.coreElements}</p>
              <div className="bento-mood-box">
                <span className="bento-mood-kicker">MOOD:</span>
                <span className="bento-mood-text">{skin.mood}</span>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            3. BRUTALIST-STACK LAYOUT
           ================================================================= */}
        {skin.layout === "brutalist-stack" && (
          <div className="layout-brutalist-stack">
            {/* Massive Raw Header */}
            <header className="brutalist-banner-header">
              <div className="brutalist-top-tape">
                <span className="brutalist-tape-stamp">
                  STATION {String(skin.number).padStart(2, "0")}{" // "}{skin.name.toUpperCase()}
                </span>
                <span className="brutalist-tape-stamp">SYSTEMS ARCHITECTURE</span>
                <span className="brutalist-tape-stamp">BIT MESRA 2023-27</span>
              </div>
              <div className="brutalist-title-box">
                <h1 className="brutalist-massive-title">
                  DHEERAJ{" // "}{SKELETON_CONTENT.author.handle.toUpperCase()}
                </h1>
                <div className="brutalist-sticker-pill" style={{ backgroundColor: skin.accent }}>
                  {skin.badge}
                </div>
              </div>
              <p className="brutalist-intro-lead">{SKELETON_CONTENT.author.shortBio}</p>
              {renderSocials()}
            </header>

            {/* Graphic Poster Banner */}
            <section className="brutalist-exhibit-row">
              <div className="brutalist-poster-box">
                <div className="brutalist-box-label">
                  <span>VISUAL ARTIFACT SPEC</span>
                  <span>{stripView ? "STRIP" : `0${activePosterIdx + 1}/04`}</span>
                </div>
                <img
                  src={currentPosterDisplay}
                  alt={`${skin.name} graphic poster`}
                  className="brutalist-poster-img"
                  loading="eager"
                />
                {renderPosterControls()}
              </div>

              <div className="brutalist-spec-box">
                <div className="brutalist-box-label">
                  <span>DESIGN SPECIFICATION</span>
                  <span>UX PLANET #50</span>
                </div>
                <h3 className="brutalist-spec-name">{skin.name}</h3>
                <p className="brutalist-spec-p">{skin.tagline}</p>
                <div className="brutalist-spec-data">
                  <div>
                    <span className="brutalist-k">CORE:</span>
                    <span className="brutalist-v">{skin.coreElements}</span>
                  </div>
                  <div>
                    <span className="brutalist-k">MOOD:</span>
                    <span className="brutalist-v">{skin.mood}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="brutalist-inspect-btn"
                  onClick={() => setIsMoodboardOpen(true)}
                  style={{ backgroundColor: skin.accent }}
                >
                  <Eye width={14} height={14} />
                  <span>INSPECT ALL 4 ARTWORKS</span>
                </button>
              </div>
            </section>

            {/* Brutalist Project Matrix */}
            <section className="brutalist-projects-section">
              <div className="brutalist-section-head">
                <h2>SYSTEMS &amp; PROJECTS</h2>
                <Link href="/projects">VIEW ALL REPOSITORIES [→]</Link>
              </div>
              {renderProjects()}
            </section>

            {/* Brutalist Experience Ledger */}
            <section className="brutalist-exp-section">
              <div className="brutalist-section-head">
                <h2>WORK HISTORY &amp; RESEARCH</h2>
                <Link href="/resume">VIEW RESUME [→]</Link>
              </div>
              {renderBioAndExperience()}
            </section>
          </div>
        )}

        {/* =================================================================
            4. FLOATING-GLASS LAYOUT
           ================================================================= */}
        {skin.layout === "floating-glass" && (
          <div className="layout-floating-glass">
            <div className="glass-ambient-sphere-1" style={{ background: skin.accent }} />
            <div className="glass-ambient-sphere-2" />

            <div className="glass-hero-pane">
              <div className="glass-pane-badge-row">
                <span className="glass-badge" style={{ borderColor: skin.accent }}>
                  {skin.badge}
                </span>
                <span className="glass-status-live">
                  <i style={{ backgroundColor: skin.accent }} />
                  Valura.Ai / BIT Mesra
                </span>
              </div>
              <h1 className="glass-hero-name">Hey, I&apos;m {SKELETON_CONTENT.author.name}.</h1>
              <p className="glass-hero-subtitle">{SKELETON_CONTENT.author.title}</p>
              <p className="glass-hero-desc">{SKELETON_CONTENT.author.shortBio}</p>
              {renderSocials()}
            </div>

            <div className="glass-center-exhibit">
              <div
                className="glass-poster-card"
                style={{
                  boxShadow: `0 30px 60px -20px ${skin.accent}44`,
                  borderColor: `${skin.accent}55`,
                }}
              >
                <div className="glass-poster-bar">
                  <span>{skin.name.toUpperCase()}{" // "}GLASS SPEC</span>
                  <span>{stripView ? "STRIP" : `STUDY 0${activePosterIdx + 1}`}</span>
                </div>
                <img
                  src={currentPosterDisplay}
                  alt={`${skin.name} glass poster exhibit`}
                  className="glass-poster-img"
                  loading="eager"
                />
                {renderPosterControls()}
              </div>
              {renderStylePlaque()}
            </div>

            <div className="glass-content-row">
              <div className="glass-card-pane">
                <div className="glass-pane-header">
                  <h3>Featured Systems</h3>
                  <Link href="/projects">
                    <ArrowUpRight width={14} height={14} />
                  </Link>
                </div>
                {renderProjects(true)}
              </div>

              <div className="glass-card-pane">
                <div className="glass-pane-header">
                  <h3>Experience Ledger</h3>
                  <Link href="/resume">
                    <ArrowUpRight width={14} height={14} />
                  </Link>
                </div>
                {renderBioAndExperience()}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            5. ARCHIVAL-FOLIO LAYOUT
           ================================================================= */}
        {skin.layout === "archival-folio" && (
          <div className="layout-archival-folio">
            <div className="folio-ornament-header">
              <div className="folio-rule-line" />
              <div className="folio-crest-badge" style={{ color: skin.accent }}>
                <span>✦ {skin.badge} ✦</span>
              </div>
              <div className="folio-rule-line" />
            </div>

            <header className="folio-hero-center">
              <span className="folio-folio-number">
                FOLIO NO. {String(skin.number).padStart(2, "0")} · {skin.name.toUpperCase()}
              </span>
              <h1 className="folio-master-title">Dheeraj</h1>
              <p className="folio-master-subtitle">{SKELETON_CONTENT.author.title}</p>
              <p className="folio-master-latin">{skin.tagline}</p>
              <div className="folio-author-bio">
                <p>{SKELETON_CONTENT.author.shortBio}</p>
              </div>
              {renderSocials()}
            </header>

            <div className="folio-art-plate-center">
              <div
                className="folio-frame-double"
                style={{ borderColor: skin.accent }}
              >
                <div className="folio-plate-heading">
                  <span>ARCHIVAL EXHIBITION PLATE</span>
                  <span>{stripView ? "COMPOSITE" : `STUDY NO. 0${activePosterIdx + 1}`}</span>
                </div>
                <img
                  src={currentPosterDisplay}
                  alt={`${skin.name} archival plate`}
                  className="folio-plate-img"
                  loading="eager"
                />
                {renderPosterControls()}
              </div>
              {renderStylePlaque()}
            </div>

            <div className="folio-two-column-corpus">
              <section className="folio-column">
                <h2 className="folio-col-heading">I. Systems &amp; Inventions</h2>
                {renderProjects()}
              </section>

              <section className="folio-column">
                <h2 className="folio-col-heading">II. Academic &amp; Professional Ledger</h2>
                {renderBioAndExperience()}
              </section>
            </div>
          </div>
        )}

        {/* =================================================================
            6. EDITORIAL-CENTERED LAYOUT
           ================================================================= */}
        {skin.layout === "editorial-centered" && (
          <div className="layout-editorial-centered">
            <div className="editorial-masthead">
              <div className="editorial-vol-bar">
                <span>ISSUE #{String(skin.number).padStart(2, "0")}</span>
                <span>{skin.name.toUpperCase()} EDITION</span>
                <span>BENGALURU / RANCHI</span>
              </div>
              <h1 className="editorial-main-title">Dheeraj</h1>
              <p className="editorial-main-standfirst">
                Systems &amp; Software Engineer at Valura.Ai. Working across distributed consensus,
                operating system kernels, and developer tooling.
              </p>
              {renderSocials()}
            </div>

            <div className="editorial-gallery-feature">
              <div
                className="editorial-poster-canvas"
                style={{ borderColor: skin.accent }}
              >
                <div className="editorial-canvas-header">
                  <span className="editorial-badge">{skin.badge}</span>
                  <span className="editorial-caption">{skin.tagline}</span>
                </div>
                <img
                  src={currentPosterDisplay}
                  alt={`${skin.name} editorial feature`}
                  className="editorial-feature-img"
                  loading="eager"
                />
                {renderPosterControls()}
              </div>
              {renderStylePlaque()}
            </div>

            <div className="editorial-columns-grid">
              <div className="editorial-col">
                <h2 className="editorial-col-title">Selected Projects</h2>
                {renderProjects()}
              </div>
              <div className="editorial-col">
                <h2 className="editorial-col-title">Experience &amp; Research</h2>
                {renderBioAndExperience()}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            7. SIDEBAR-LEFT LAYOUT (Blueprint / Technical)
           ================================================================= */}
        {skin.layout === "sidebar-left" && (
          <div className="layout-sidebar-left">
            <aside className="sidebar-blueprint-rail" style={{ borderColor: skin.accent }}>
              <div className="blueprint-stamp">
                <span className="blueprint-stamp-num">
                  FIG. {String(skin.number).padStart(2, "0")}
                </span>
                <span className="blueprint-stamp-title">{skin.name.toUpperCase()}</span>
              </div>
              <div className="blueprint-author-block">
                <h2>{SKELETON_CONTENT.author.name}</h2>
                <p className="blueprint-role">{SKELETON_CONTENT.author.title}</p>
                <p className="blueprint-univ">BIT Mesra · 2023–2027</p>
              </div>
              <div className="blueprint-nav-section">
                <span className="blueprint-sec-label">NAVIGATION</span>
                {SKELETON_CONTENT.navLinks.map((nl) => (
                  <Link key={nl.href} href={nl.href} className="blueprint-nav-item">
                    <span>{nl.label}</span>
                    <ArrowRight width={12} height={12} />
                  </Link>
                ))}
              </div>
              <div className="blueprint-socials-block">{renderSocials()}</div>
              {renderStylePlaque()}
            </aside>

            <div className="sidebar-blueprint-body">
              <div
                className="blueprint-art-frame"
                style={{ borderColor: skin.accent }}
              >
                <div className="blueprint-art-header">
                  <span>TECHNICAL DRAWING{" // "}{skin.name.toUpperCase()}</span>
                  <span>{stripView ? "STRIP" : `0${activePosterIdx + 1} / 04`}</span>
                </div>
                <img
                  src={currentPosterDisplay}
                  alt={`${skin.name} technical blueprint`}
                  className="blueprint-art-img"
                  loading="eager"
                />
                {renderPosterControls()}
              </div>

              <section className="blueprint-section">
                <h2 className="blueprint-heading">ENGINEERING IMPLEMENTATIONS</h2>
                {renderProjects()}
              </section>

              <section className="blueprint-section">
                <h2 className="blueprint-heading">EXPERIENCE &amp; RESEARCH SPEC</h2>
                {renderBioAndExperience()}
              </section>
            </div>
          </div>
        )}

        {/* =================================================================
            8. MINIMAL-ZEN LAYOUT
           ================================================================= */}
        {skin.layout === "minimal-zen" && (
          <div className="layout-minimal-zen">
            <header className="zen-header">
              <span className="zen-kicker" style={{ color: skin.accent }}>
                {skin.badge} · FM {String(skin.number).padStart(2, "0")}
              </span>
              <h1 className="zen-title">Hey, I&apos;m {SKELETON_CONTENT.author.name}.</h1>
              <p className="zen-sub">{SKELETON_CONTENT.author.title}.</p>
              <p className="zen-bio">{SKELETON_CONTENT.author.shortBio}</p>
              {renderSocials()}
            </header>

            <div className="zen-art-container">
              <div
                className="zen-art-card"
                style={{ borderColor: skin.accent }}
              >
                <div className="zen-card-top">
                  <span>{skin.name}</span>
                  <span>{stripView ? "STRIP" : `STUDY 0${activePosterIdx + 1}`}</span>
                </div>
                <img
                  src={currentPosterDisplay}
                  alt={`${skin.name} zen artwork`}
                  className="zen-art-img"
                  loading="eager"
                />
                {renderPosterControls()}
              </div>
              {renderStylePlaque()}
            </div>

            <div className="zen-dual-flow">
              <section className="zen-column">
                <h2 className="zen-section-title">Projects</h2>
                {renderProjects()}
              </section>
              <section className="zen-column">
                <h2 className="zen-section-title">Experience</h2>
                {renderBioAndExperience()}
              </section>
            </div>
          </div>
        )}
      </main>

      {/* Full Quad-Poster Moodboard Modal */}
      <SkinMoodboardModal
        skin={skin}
        isOpen={isMoodboardOpen}
        onClose={() => setIsMoodboardOpen(false)}
        onSelectSkin={handleSelectSkinId}
      />
    </>
  );
}
