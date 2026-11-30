"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code, Eye, Terminal } from "@mojilibrary/react";
import { useSkin } from "@/components/skin-provider";
import { SKELETON_CONTENT } from "@/lib/content-skeleton";

export function SkinGraphicShowcase() {
  const { skin, openMoodboard } = useSkin();

  // Helper to render social links across styles
  const renderSocials = (className = "showcase-social-row") => (
    <div className={className}>
      {SKELETON_CONTENT.socials.map((s, idx) => (
        <span key={s.label} className="showcase-social-item">
          {idx > 0 && <span className="showcase-social-slash">{" / "}</span>}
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

  // Helper for quick station & moodboard trigger
  const renderStationKicker = (badgeText?: string) => (
    <div className="skin-station-kicker">
      <span className="station-kicker-badge" style={{ backgroundColor: skin.accent }}>
        {badgeText || skin.badge}
      </span>
      <span className="station-kicker-freq">FM {String(skin.number).padStart(2, "0")}</span>
      <button
        type="button"
        className="station-kicker-spec-btn"
        onClick={openMoodboard}
        title="Inspect Reference Moodboard & 4 Studies"
      >
        <Eye width={12} height={12} />
        <span>SPEC</span>
      </button>
    </div>
  );

  // =========================================================================
  // 1. DE STIJL (Piet Mondrian Orthogonal Primary Grid)
  // =========================================================================
  if (skin.id === "de-stijl") {
    return (
      <main className="destijl-container" id="main-content">
        {renderStationKicker("DE STIJL // 1917")}
        <div className="destijl-grid">
          {/* Main White Cell: Identity */}
          <div className="destijl-cell destijl-cell-white destijl-cell-hero">
            <h1 className="destijl-title">DHEERAJ</h1>
            <p className="destijl-subtitle">SYSTEMS &amp; SOFTWARE ENGINEER</p>
            <p className="destijl-bio">{SKELETON_CONTENT.author.shortBio}</p>
            {renderSocials("destijl-socials")}
          </div>

          {/* Cadmium Red Cell: Current Role at Valura.Ai */}
          <div className="destijl-cell destijl-cell-red">
            <span className="destijl-cell-tag">VALURA.AI</span>
            <h3>{SKELETON_CONTENT.currentRole.role}</h3>
            <p>{SKELETON_CONTENT.currentRole.company} · {SKELETON_CONTENT.currentRole.location}</p>
            <p className="destijl-sub">{SKELETON_CONTENT.currentRole.description}</p>
            <Link href={SKELETON_CONTENT.currentRole.href} className="destijl-link">
              <span>LEDGER [→]</span>
            </Link>
          </div>

          {/* Lemon Yellow Cell: Academics & Research */}
          <div className="destijl-cell destijl-cell-yellow">
            <span className="destijl-cell-tag">BIT MESRA · 2023–27</span>
            <h3>B.Tech Computer Science</h3>
            <p>NIT Calicut Research Intern (EEG Transformers)</p>
            <p>OZI SDE Intern (Search &amp; APIs)</p>
            <Link href="/resume" className="destijl-link">
              <span>RESUME [→]</span>
            </Link>
          </div>

          {/* Cobalt Blue Cell: Featured Systems (Hiroshi & Biscuit) */}
          <div className="destijl-cell destijl-cell-blue">
            <span className="destijl-cell-tag">INVENTIONS</span>
            <div className="destijl-proj-item">
              <h4>Hiroshi OS</h4>
              <p>Durable AI execution engine in Rust, SQLite &amp; GPUIX.</p>
              <Link href="/projects/hiroshi-os">HIROSHI [→]</Link>
            </div>
            <div className="destijl-proj-item">
              <h4>Biscuit</h4>
              <p>Tree-sitter AST hackable code editor in Python.</p>
              <Link href="/projects/biscuit">BISCUIT [→]</Link>
            </div>
          </div>

          {/* Black Cell: Navigation & Quick Links */}
          <div className="destijl-cell destijl-cell-black">
            <span className="destijl-cell-tag">NAVIGATION</span>
            <div className="destijl-nav-links">
              {SKELETON_CONTENT.navLinks.map((nl) => (
                <Link key={nl.href} href={nl.href}>
                  {nl.label.toUpperCase()}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 2. BLUEPRINT / TECHNICAL CAD SCHEMATIC
  // =========================================================================
  if (skin.id === "blueprint" || skin.id === "conceptual-sketch") {
    return (
      <main className="blueprint-canvas-container" id="main-content">
        <div className="blueprint-crosshair top-left">+</div>
        <div className="blueprint-crosshair top-right">+</div>
        <div className="blueprint-crosshair bottom-left">+</div>
        <div className="blueprint-crosshair bottom-right">+</div>

        {/* CAD Drafting Top Dimension Bar */}
        <div className="blueprint-dimension-bar">
          <span className="dim-line">|&larr;</span>
          <span className="dim-text">DIM_X: 1920mm [BIT_MESRA_CSE]</span>
          <span className="dim-line">&rarr;|</span>
        </div>

        <div className="blueprint-drawing-frame">
          {/* Engineering Title Block */}
          <div className="blueprint-title-block">
            <div className="title-block-row">
              <span className="tb-label">SPECIFICATION:</span>
              <span className="tb-value">SYSTEMS ARCHITECTURE &amp; KERNEL SCHEMATICS</span>
            </div>
            <div className="title-block-row">
              <span className="tb-label">ENGINEER:</span>
              <span className="tb-value">{SKELETON_CONTENT.author.name.toUpperCase()} (tomlin7)</span>
            </div>
            <div className="title-block-row">
              <span className="tb-label">DWG NO:</span>
              <span className="tb-value">DWG-2026-SYS-{skin.number}{" // "}SCALE 1:1</span>
            </div>
            <div className="title-block-row">
              <span className="tb-label">AFFILIATION:</span>
              <span className="tb-value">VALURA.AI CTO OFFICE / BIT MESRA (2023–2027)</span>
            </div>
          </div>

          {/* Hero Drafting Header */}
          <header className="blueprint-hero">
            <div className="blueprint-cad-badge">CAD-SYS REV 4.2</div>
            <h1 className="blueprint-main-title">
              {SKELETON_CONTENT.author.name.toUpperCase()}{" // "}SYSTEMS ENGINEER
            </h1>
            <p className="blueprint-lead">{SKELETON_CONTENT.author.shortBio}</p>
            {renderSocials("blueprint-social-row")}
          </header>

          {/* Schematics Grid: Hiroshi OS & Biscuit & QuorumKV */}
          <section className="blueprint-schematics-grid">
            <div className="blueprint-sec-tag">&lt;--- SYSTEM IMPLEMENTATION MODULES ---&gt;</div>
            <div className="blueprint-modules-row">
              {SKELETON_CONTENT.featuredProjects.map((p) => (
                <article key={p.slug} className="blueprint-module-card">
                  <div className="module-head">
                    <span className="module-id">FIG_{p.slug.toUpperCase()}</span>
                    <span className="module-status">STATE: PASS</span>
                  </div>
                  <h3 className="module-title">
                    <Link href={p.href}>{p.title}</Link>
                  </h3>
                  <p className="module-desc">{p.description}</p>
                  <div className="module-specs">
                    {p.tech.map((t) => (
                      <span key={t} className="module-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="module-actions">
                    <Link href={p.href} className="module-btn">
                      <span>SCHEMATIC [→]</span>
                    </Link>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="module-btn">
                        <Code width={12} height={12} />
                        <span>SOURCE</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Track Record Blueprint Ledger */}
          <section className="blueprint-ledger-section">
            <div className="blueprint-sec-tag">&lt;--- CAREER LEDGER &amp; VERIFIED RUNS ---&gt;</div>
            <div className="blueprint-ledger-table">
              <div className="ledger-row is-head">
                <span>STATION</span>
                <span>ROLE</span>
                <span>DURATION</span>
                <span>SCOPE</span>
              </div>
              <div className="ledger-row">
                <span className="ledger-station">VALURA.AI</span>
                <span>{SKELETON_CONTENT.currentRole.role}</span>
                <span>{SKELETON_CONTENT.currentRole.period}</span>
                <span>{SKELETON_CONTENT.currentRole.description}</span>
              </div>
              {SKELETON_CONTENT.previousRoles.map((r) => (
                <div key={r.company} className="ledger-row">
                  <span className="ledger-station">{r.company}</span>
                  <span>{r.role}</span>
                  <span>{r.period}</span>
                  <span>{r.description}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 3. NEO-BRUTALISM (Gumroad / Figma 6px Hard Drop Shadow & Acid Yellow)
  // =========================================================================
  if (skin.id === "neo-brutalism" || skin.id === "brutalism" || skin.id === "acid-graphics") {
    return (
      <main className="neobrutal-container" id="main-content">
        {/* Top Warning Sticker Tape */}
        <div className="neobrutal-tape-bar">
          <span>✦ LIVE SITE SKIN: {skin.name.toUpperCase()}</span>
          <span>STATION FM {String(skin.number).padStart(2, "0")}</span>
          <span>VALURA.AI CTO&apos;S OFFICE</span>
          <span>BIT MESRA 2023–2027</span>
          <button type="button" onClick={openMoodboard} className="neobrutal-tape-spec">
            [SPEC +]
          </button>
        </div>

        {/* Hero Card with 8px Hard Black Shadow */}
        <header className="neobrutal-hero-box">
          <div className="neobrutal-sticker-row">
            <span className="neobrutal-sticker-tag is-yellow">✦ SYSTEMS ENGINEER</span>
            <span className="neobrutal-sticker-tag is-pink">VALURA.AI</span>
            <span className="neobrutal-sticker-tag is-cyan">BIT MESRA 2027</span>
          </div>

          <h1 className="neobrutal-title">
            HEY, I&apos;M {SKELETON_CONTENT.author.name.toUpperCase()}.
          </h1>

          <p className="neobrutal-subtitle">
            Undergrad at BIT Mesra building distributed consensus, operating system kernels &amp; developer tools.
          </p>

          <p className="neobrutal-bio">{SKELETON_CONTENT.author.shortBio}</p>

          <div className="neobrutal-actions-row">
            <Link href="/projects" className="neobrutal-big-btn is-yellow">
              <span>EXPLORE PROJECTS [→]</span>
            </Link>
            <Link href="/resume" className="neobrutal-big-btn is-white">
              <span>VIEW RESUME [→]</span>
            </Link>
            <Link href="/terminal" className="neobrutal-big-btn is-cyan">
              <Terminal width={16} height={16} />
              <span>TERMINAL</span>
            </Link>
          </div>

          {renderSocials("neobrutal-socials")}
        </header>

        {/* Projects Grid with Offset Shadows */}
        <section className="neobrutal-section">
          <div className="neobrutal-section-title-box">
            <h2>SYSTEMS &amp; INVENTIONS</h2>
            <Link href="/projects">VIEW ALL [→]</Link>
          </div>

          <div className="neobrutal-projects-grid">
            {SKELETON_CONTENT.featuredProjects.map((p, idx) => (
              <article
                key={p.slug}
                className="neobrutal-card"
                style={{
                  backgroundColor:
                    idx === 0 ? "#fef08a" : idx === 1 ? "#fed7aa" : idx === 2 ? "#e9d5ff" : "#bae6fd",
                }}
              >
                <div className="neobrutal-card-head">
                  <span className="neobrutal-card-index">0{idx + 1}</span>
                  <span className="neobrutal-card-badge">{p.subtitle.toUpperCase()}</span>
                </div>
                <h3 className="neobrutal-proj-name">
                  <Link href={p.href}>{p.title}</Link>
                </h3>
                <p className="neobrutal-proj-desc">{p.description}</p>
                <div className="neobrutal-card-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="neobrutal-tech-pill">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="neobrutal-card-btns">
                  <Link href={p.href} className="neobrutal-btn-sm">
                    <span>EXPLORE [→]</span>
                  </Link>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="neobrutal-btn-sm">
                      <Code width={13} height={13} />
                      <span>REPO</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience Ledger */}
        <section className="neobrutal-section">
          <div className="neobrutal-section-title-box">
            <h2>EXPERIENCE &amp; RESEARCH</h2>
            <Link href="/resume">RESUME [→]</Link>
          </div>

          <div className="neobrutal-ledger-stack">
            <div className="neobrutal-ledger-item is-active">
              <div className="ledger-badge-row">
                <span className="ledger-pill is-current">CURRENT INTERN</span>
                <span className="ledger-corp">{SKELETON_CONTENT.currentRole.company}</span>
                <span className="ledger-time">{SKELETON_CONTENT.currentRole.period}</span>
              </div>
              <h3 className="ledger-job">{SKELETON_CONTENT.currentRole.role}</h3>
              <p className="ledger-desc">{SKELETON_CONTENT.currentRole.description}</p>
            </div>

            {SKELETON_CONTENT.previousRoles.map((r) => (
              <div key={r.company} className="neobrutal-ledger-item">
                <div className="ledger-badge-row">
                  <span className="ledger-pill">PREVIOUS</span>
                  <span className="ledger-corp">{r.company}</span>
                  <span className="ledger-time">{r.period}</span>
                </div>
                <h3 className="ledger-job">{r.role}</h3>
                <p className="ledger-desc">{r.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  // =========================================================================
  // 4. BAUHAUS & CONSTRUCTIVISM (Weimar Primary Geometry & Diagonal Axes)
  // =========================================================================
  if (skin.id === "bauhaus" || skin.id === "constructivism" || skin.id === "modular-typography") {
    return (
      <main className="bauhaus-container" id="main-content">
        {/* Bauhaus Geometric Background Elements */}
        <div className="bauhaus-circle-red" />
        <div className="bauhaus-bar-blue" />
        <div className="bauhaus-triangle-yellow" />

        <div className="bauhaus-content-wrapper">
          <div className="bauhaus-header-block">
            <div className="bauhaus-year-stamp">
              <span>WEIMAR{" // "}DESSAU{" // "}1919</span>
              <span>FM {String(skin.number).padStart(2, "0")} · {skin.name.toUpperCase()}</span>
            </div>
            <h1 className="bauhaus-main-title">DHEERAJ</h1>
            <p className="bauhaus-subtitle">SYSTEMS &amp; SOFTWARE ENGINEER</p>
            <p className="bauhaus-bio">{SKELETON_CONTENT.author.shortBio}</p>
            {renderSocials("bauhaus-socials")}
          </div>

          <div className="bauhaus-diagonal-divider">
            <span className="divider-label">FORM FOLLOWS FUNCTION{" // "}SYSTEMS COMPOSITION</span>
          </div>

          <div className="bauhaus-sections-grid">
            <section className="bauhaus-card bauhaus-card-projects">
              <span className="bauhaus-card-kicker">I. INVENTIONS</span>
              <h2>Selected Systems</h2>
              <div className="bauhaus-proj-list">
                {SKELETON_CONTENT.featuredProjects.map((p) => (
                  <div key={p.slug} className="bauhaus-proj-item">
                    <div className="proj-line">
                      <h3>
                        <Link href={p.href}>{p.title}</Link>
                      </h3>
                      <Link href={p.href} className="bauhaus-arrow">
                        <ArrowRight width={16} height={16} />
                      </Link>
                    </div>
                    <p>{p.description}</p>
                    <div className="bauhaus-tags">
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bauhaus-card bauhaus-card-career">
              <span className="bauhaus-card-kicker">II. WORK LEDGER</span>
              <h2>Experience</h2>
              <div className="bauhaus-exp-item">
                <span className="exp-year">{SKELETON_CONTENT.currentRole.period}</span>
                <h3>{SKELETON_CONTENT.currentRole.company}</h3>
                <p className="exp-role">{SKELETON_CONTENT.currentRole.role}</p>
                <p className="exp-desc">{SKELETON_CONTENT.currentRole.description}</p>
              </div>

              {SKELETON_CONTENT.previousRoles.map((r) => (
                <div key={r.company} className="bauhaus-exp-item">
                  <span className="exp-year">{r.period}</span>
                  <h3>{r.company}</h3>
                  <p className="exp-role">{r.role}</p>
                  <p className="exp-desc">{r.description}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 5. CYBERPUNK (High-Tech Dystopian HUD, Scanlines & Chamfered Cards)
  // =========================================================================
  if (skin.id === "cyberpunk" || skin.id === "cybercore" || skin.id === "glitch-art") {
    return (
      <main className="cyberpunk-container" id="main-content">
        <div className="cyberpunk-scanlines" />

        {/* Hazard Caution Bar */}
        <div className="cyberpunk-hazard-stripe">
          <span>{"// "}WARNING: QUANTUM KERNEL ACTIVE</span>
          <span>VALURA.AI_GATEWAY{" // "}HIROSHI-OS-x86_64</span>
          <span>STATUS: ALL_SYSTEMS_NOMINAL</span>
        </div>

        <div className="cyberpunk-hud-frame">
          <header className="cyberpunk-hero-hud">
            <div className="cyberpunk-telemetry-row">
              <span className="cyber-pill">AGENT{" // "}DHEERAJ</span>
              <span className="cyber-pill">SYS_ENGINEER</span>
              <span className="cyber-pill">BIT_MESRA [2023-2027]</span>
              <span className="cyber-freq">FM {String(skin.number).padStart(2, "0")}</span>
            </div>

            <h1 className="cyberpunk-hero-glitch">
              DHEERAJ<span className="cyber-cursor">_</span>
            </h1>

            <p className="cyberpunk-lead">
              Systems &amp; Software Engineer at Valura.Ai. Specializing in distributed consensus, fault-tolerant kernels &amp; developer ergonomic tools.
            </p>

            <p className="cyberpunk-bio">{SKELETON_CONTENT.author.shortBio}</p>

            <div className="cyberpunk-hud-buttons">
              <Link href="/projects" className="cyber-btn cyber-btn-primary">
                <span>INITIALIZE_PROJECTS</span>
                <ArrowRight width={14} height={14} />
              </Link>
              <Link href="/terminal" className="cyber-btn cyber-btn-terminal">
                <Terminal width={14} height={14} />
                <span>SHELL_TERMINAL</span>
              </Link>
              <button type="button" onClick={openMoodboard} className="cyber-btn cyber-btn-spec">
                <Eye width={14} height={14} />
                <span>SPEC_MOODBOARD</span>
              </button>
            </div>

            {renderSocials("cyberpunk-socials")}
          </header>

          <section className="cyberpunk-section">
            <div className="cyberpunk-sec-bar">
              <span className="cyber-sec-title">&gt; INVENTORY{" // "}SYSTEM_MODULES</span>
              <span className="cyber-sec-meta">LOADED: 4 NODES</span>
            </div>

            <div className="cyberpunk-grid">
              {SKELETON_CONTENT.featuredProjects.map((p) => (
                <article key={p.slug} className="cyberpunk-card">
                  <div className="cyberpunk-card-corner top-left" />
                  <div className="cyberpunk-card-corner bottom-right" />
                  <div className="cyber-card-header">
                    <span className="cyber-node-id">NODE::{p.slug.toUpperCase()}</span>
                    <span className="cyber-node-status">STABLE</span>
                  </div>
                  <h3 className="cyber-proj-title">
                    <Link href={p.href}>{p.title}</Link>
                  </h3>
                  <p className="cyber-proj-desc">{p.description}</p>
                  <div className="cyber-card-tech">
                    {p.tech.map((t) => (
                      <span key={t} className="cyber-tech-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="cyber-card-links">
                    <Link href={p.href} className="cyber-card-link">
                      <span>EXECUTE [→]</span>
                    </Link>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="cyber-card-link">
                        <Code width={12} height={12} />
                        <span>SRC</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="cyberpunk-section">
            <div className="cyberpunk-sec-bar">
              <span className="cyber-sec-title">&gt; RECORD_FEED{" // "}WORK_LEDGER</span>
              <span className="cyber-sec-meta">CONNECTED</span>
            </div>

            <div className="cyberpunk-records">
              <div className="cyber-record-item is-live">
                <span className="cyber-rec-tag">CURRENT_ROLE</span>
                <h4>{SKELETON_CONTENT.currentRole.company}</h4>
                <p className="cyber-rec-role">{SKELETON_CONTENT.currentRole.role}</p>
                <p className="cyber-rec-desc">{SKELETON_CONTENT.currentRole.description}</p>
              </div>

              {SKELETON_CONTENT.previousRoles.map((r) => (
                <div key={r.company} className="cyber-record-item">
                  <span className="cyber-rec-tag">HISTORY_LOG</span>
                  <h4>{r.company}</h4>
                  <p className="cyber-rec-role">{r.role}</p>
                  <p className="cyber-rec-desc">{r.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 6. SYNTHWAVE / OUTRUN (Perspective 3D Grid Floor & Sunset Glow)
  // =========================================================================
  if (skin.id === "synthwave") {
    return (
      <main className="synthwave-container" id="main-content">
        <div className="synthwave-sun" />
        <div className="synthwave-grid-floor" />

        <div className="synthwave-content">
          {renderStationKicker("SYNTHWAVE // 1984")}

          <header className="synthwave-hero">
            <span className="synthwave-chrome-badge">★ NEON PROTOCOL ★</span>
            <h1 className="synthwave-chrome-title">DHEERAJ</h1>
            <p className="synthwave-neon-sub">SYSTEMS &amp; SOFTWARE ENGINEER</p>
            <p className="synthwave-bio">{SKELETON_CONTENT.author.shortBio}</p>
            {renderSocials("synthwave-socials")}
          </header>

          <div className="synthwave-cards-grid">
            {SKELETON_CONTENT.featuredProjects.map((p) => (
              <article key={p.slug} className="synthwave-card">
                <div className="synth-card-top">
                  <span>OUTRUN_SYS</span>
                  <span>{p.subtitle}</span>
                </div>
                <h3>
                  <Link href={p.href}>{p.title}</Link>
                </h3>
                <p>{p.description}</p>
                <div className="synth-tech-row">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Link href={p.href} className="synth-glow-btn">
                  <span>OVERDRIVE [→]</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 7. VAPORWAVE (Windows 95 Dialogue Windows & Pastel Aesthetic)
  // =========================================================================
  if (skin.id === "vaporwave") {
    return (
      <main className="vaporwave-container" id="main-content">
        {renderStationKicker("VAPORWAVE // AESTHETIC 95")}

        {/* Windows 95 Dialog Box 1: Dheeraj Profile */}
        <div className="win95-window">
          <div className="win95-titlebar">
            <div className="win95-title-text">
              <span>Dheeraj.exe - Systems Engineer</span>
            </div>
            <div className="win95-controls">
              <button type="button">_</button>
              <button type="button">□</button>
              <button type="button">×</button>
            </div>
          </div>
          <div className="win95-body">
            <h1 className="win95-heading">Hey, I&apos;m Dheeraj.</h1>
            <p className="win95-tag">Systems &amp; Software Engineer at Valura.Ai.</p>
            <p className="win95-desc">{SKELETON_CONTENT.author.shortBio}</p>
            <div className="win95-btn-row">
              <Link href="/projects" className="win95-btn">
                <span>Open Projects...</span>
              </Link>
              <Link href="/resume" className="win95-btn">
                <span>View Resume.txt</span>
              </Link>
              <Link href="/terminal" className="win95-btn">
                <span>MS-DOS Prompt</span>
              </Link>
            </div>
            {renderSocials("win95-socials")}
          </div>
        </div>

        {/* Windows 95 Dialog Box 2: Systems Inventions */}
        <div className="win95-window">
          <div className="win95-titlebar">
            <div className="win95-title-text">
              <span>C:\SYSTEM32\INVENTIONS\*.*</span>
            </div>
            <div className="win95-controls">
              <button type="button">_</button>
              <button type="button">□</button>
              <button type="button">×</button>
            </div>
          </div>
          <div className="win95-body">
            <div className="win95-file-list">
              {SKELETON_CONTENT.featuredProjects.map((p) => (
                <div key={p.slug} className="win95-file-row">
                  <span className="file-icon">💾</span>
                  <div className="file-info">
                    <h4>
                      <Link href={p.href}>{p.title}.exe</Link>
                    </h4>
                    <p>{p.description}</p>
                    <span className="file-meta">TECH: {p.tech.join(", ")}</span>
                  </div>
                  <Link href={p.href} className="win95-btn-mini">
                    Run
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 8. POP ART (Roy Lichtenstein Ben-Day Dots & Comic Burst Panels)
  // =========================================================================
  if (skin.id === "pop-art" || skin.id === "kitsch") {
    return (
      <main className="popart-container" id="main-content">
        <div className="popart-burst-badge">POW!</div>
        {renderStationKicker("POP ART // WARHOL & LICHTENSTEIN")}

        <div className="popart-comic-grid">
          {/* Panel 1: Identity */}
          <div className="popart-panel popart-panel-hero">
            <div className="popart-caption-box">PANEL 1: THE SYSTEMS ENGINEER</div>
            <h1 className="popart-hero-name">HEY, I&apos;M DHEERAJ!</h1>
            <p className="popart-speech-bubble">
              &ldquo;Building distributed consensus engines and operating system kernels at lightning speed!&rdquo;
            </p>
            <p className="popart-bio-sub">{SKELETON_CONTENT.author.shortBio}</p>
            {renderSocials("popart-socials")}
          </div>

          {/* Panel 2: Valura.Ai Mission */}
          <div className="popart-panel popart-panel-action">
            <div className="popart-caption-box">CURRENT MISSION: VALURA.AI</div>
            <div className="popart-starburst">SDE!</div>
            <h3>{SKELETON_CONTENT.currentRole.company}</h3>
            <p className="popart-action-text">{SKELETON_CONTENT.currentRole.role}</p>
            <p>{SKELETON_CONTENT.currentRole.description}</p>
            <Link href="/resume" className="popart-comic-btn">
              <span>CHECK RESUME! [→]</span>
            </Link>
          </div>

          {/* Panel 3: Inventions */}
          <div className="popart-panel popart-panel-projects">
            <div className="popart-caption-box">FEATURED INVENTIONS: HIROSHI &amp; BISCUIT</div>
            <div className="popart-proj-cards">
              {SKELETON_CONTENT.featuredProjects.slice(0, 2).map((p) => (
                <div key={p.slug} className="popart-mini-card">
                  <h4>
                    <Link href={p.href}>{p.title}</Link>
                  </h4>
                  <p>{p.description}</p>
                  <Link href={p.href} className="popart-link-btn">
                    READ STORY [→]
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 9. PIXEL ART (16-Bit Retro Arcade RPG Character Sheet)
  // =========================================================================
  if (skin.id === "pixel-art") {
    return (
      <main className="pixelart-container" id="main-content">
        <div className="pixel-scanlines" />
        {renderStationKicker("16-BIT // ARCADE QUEST")}

        <div className="pixel-rpg-box">
          <div className="pixel-stat-header">
            <span className="pixel-blink">&gt;&gt;</span>
            <span>PLAYER: DHEERAJ</span>
            <span>LVL: 2027 [BIT MESRA]</span>
            <span>CLASS: SYSTEMS ENGINEER</span>
          </div>

          <div className="pixel-hp-bar">
            <span>HP:</span>
            <div className="pixel-bar-fill"><div style={{ width: "95%" }} /></div>
            <span>MP: RUST/GO</span>
          </div>

          <h1 className="pixel-main-title">DHEERAJ</h1>
          <p className="pixel-quest-lead">
            &ldquo;Greetings traveler! I build distributed consensus, operating system kernels, and developer tools.&rdquo;
          </p>

          <p className="pixel-bio-text">{SKELETON_CONTENT.author.shortBio}</p>

          <div className="pixel-quest-buttons">
            <Link href="/projects" className="pixel-btn">
              <span>[1] QUEST: PROJECTS</span>
            </Link>
            <Link href="/resume" className="pixel-btn">
              <span>[2] STATS: RESUME</span>
            </Link>
            <Link href="/terminal" className="pixel-btn">
              <span>[3] BASH TERMINAL</span>
            </Link>
          </div>

          {renderSocials("pixel-socials")}

          <div className="pixel-inventory-section">
            <div className="pixel-inv-title">-- INVENTORY: ARTIFACTS --</div>
            <div className="pixel-inv-grid">
              {SKELETON_CONTENT.featuredProjects.map((p, idx) => (
                <div key={p.slug} className="pixel-item-card">
                  <span className="pixel-item-icon">ITEM #{idx + 1}</span>
                  <h3>
                    <Link href={p.href}>{p.title}</Link>
                  </h3>
                  <p>{p.description}</p>
                  <Link href={p.href} className="pixel-use-btn">
                    EQUIP [→]
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 10. NEOCLASSICAL (Greco-Roman Monument, Fluted Columns & Laurel Order)
  // =========================================================================
  if (skin.id === "neoclassical" || skin.id === "acanthus") {
    return (
      <main className="neoclassical-container" id="main-content">
        <div className="classic-pediment">
          <span className="classic-latin-motto">ARCHITECTURA SYSTEMATUM · MMXXVI</span>
          <div className="classic-laurel-crest">✦ 🏛️ ✦</div>
          {renderStationKicker("№ 01 · CLASSICVM")}
        </div>

        <div className="classic-colonnade-layout">
          <aside className="classic-fluted-column left" aria-hidden="true">
            <div className="column-capital" />
            <div className="column-shaft" />
            <div className="column-base" />
          </aside>

          <div className="classic-sanctum">
            <header className="classic-hero">
              <span className="classic-inscript">DHEERAJ CHANDRASEKARAN</span>
              <h1 className="classic-master-title">DHEERAJ</h1>
              <p className="classic-master-subtitle">INGENIARIVS SYSTEMATVM ET PROGRAMMATVM</p>
              <div className="classic-divider-rule" />
              <p className="classic-short-bio">{SKELETON_CONTENT.author.shortBio}</p>
              {renderSocials("classic-socials")}
            </header>

            <section className="classic-corpus-section">
              <h2 className="classic-section-heading">I. OPERA SYSTEMICA (PROJECTS)</h2>
              <div className="classic-works-grid">
                {SKELETON_CONTENT.featuredProjects.map((p) => (
                  <article key={p.slug} className="classic-work-card">
                    <span className="classic-work-num">OPVS{" // "}{p.slug.toUpperCase()}</span>
                    <h3>
                      <Link href={p.href}>{p.title}</Link>
                    </h3>
                    <p>{p.description}</p>
                    <div className="classic-work-tech">
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <Link href={p.href} className="classic-learn-link">
                      DISCERE AMPLIVS [→]
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            <section className="classic-corpus-section">
              <h2 className="classic-section-heading">II. CURRICVLVM ET EXPERIENTIA</h2>
              <div className="classic-experience-monograph">
                <div className="classic-exp-block">
                  <span className="classic-exp-period">{SKELETON_CONTENT.currentRole.period}</span>
                  <h3>{SKELETON_CONTENT.currentRole.company}</h3>
                  <p className="classic-exp-role">{SKELETON_CONTENT.currentRole.role}</p>
                  <p>{SKELETON_CONTENT.currentRole.description}</p>
                </div>

                {SKELETON_CONTENT.previousRoles.map((r) => (
                  <div key={r.company} className="classic-exp-block">
                    <span className="classic-exp-period">{r.period}</span>
                    <h3>{r.company}</h3>
                    <p className="classic-exp-role">{r.role}</p>
                    <p>{r.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="classic-fluted-column right" aria-hidden="true">
            <div className="column-capital" />
            <div className="column-shaft" />
            <div className="column-base" />
          </aside>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 11. UKIYO-E (Traditional Japanese Woodblock Print, Hankō Stamp & Waves)
  // =========================================================================
  if (skin.id === "ukiyo-e" || skin.id === "japanese-minimal") {
    return (
      <main className="ukiyoe-container" id="main-content">
        <div className="ukiyoe-paper-texture" />

        <div className="ukiyoe-layout">
          {/* Vertical Japanese Calligraphy Banner & Hankō Seal */}
          <aside className="ukiyoe-vertical-rail">
            <div className="ukiyoe-hanko-seal" title="Hanko Stamp Seal">
              <span>東</span>
              <span>京</span>
            </div>
            <div className="ukiyoe-vertical-text">
              <span>シ</span>
              <span>ス</span>
              <span>テ</span>
              <span>ム</span>
              <span>開</span>
              <span>発</span>
              <span>者</span>
            </div>
            <span className="ukiyoe-station">№ 10</span>
          </aside>

          <div className="ukiyoe-main-scroll">
            {renderStationKicker("UKIYO-E // 浮世絵")}

            <header className="ukiyoe-hero">
              <span className="ukiyoe-subtitle-banner">SYSTEMS &amp; SOFTWARE ENGINEER</span>
              <h1 className="ukiyoe-title">Dheeraj</h1>
              <p className="ukiyoe-bio">{SKELETON_CONTENT.author.shortBio}</p>
              {renderSocials("ukiyoe-socials")}
            </header>

            <section className="ukiyoe-woodblock-works">
              <h2 className="ukiyoe-heading">工芸{" // "}SELECTED CREATIONS</h2>
              <div className="ukiyoe-cards-grid">
                {SKELETON_CONTENT.featuredProjects.map((p) => (
                  <article key={p.slug} className="ukiyoe-card">
                    <div className="ukiyoe-card-hanko">印</div>
                    <h3>
                      <Link href={p.href}>{p.title}</Link>
                    </h3>
                    <p>{p.description}</p>
                    <div className="ukiyoe-tags">
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <Link href={p.href} className="ukiyoe-link">
                      <span>拝見 [→]</span>
                    </Link>
                  </article>
                ))}
              </div>
            </section>

            <section className="ukiyoe-woodblock-works">
              <h2 className="ukiyoe-heading">経歴{" // "}RECORD OF SERVICE</h2>
              <div className="ukiyoe-ledger">
                <div className="ukiyoe-ledger-item">
                  <span className="ukiyoe-time">{SKELETON_CONTENT.currentRole.period}</span>
                  <h3>{SKELETON_CONTENT.currentRole.company}</h3>
                  <p className="ukiyoe-role">{SKELETON_CONTENT.currentRole.role}</p>
                  <p>{SKELETON_CONTENT.currentRole.description}</p>
                </div>
                {SKELETON_CONTENT.previousRoles.map((r) => (
                  <div key={r.company} className="ukiyoe-ledger-item">
                    <span className="ukiyoe-time">{r.period}</span>
                    <h3>{r.company}</h3>
                    <p className="ukiyoe-role">{r.role}</p>
                    <p>{r.description}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    );
  }

  // =========================================================================
  // 12. DEFAULT FALLBACK GRAPHIC ENGINE (Modular Bento & Editorial)
  // Covers Bento Box, Glassmorphism, Swiss Style, Minimal Zen, etc.
  // =========================================================================
  return (
    <main className={`default-graphic-container skin-${skin.id}`} id="main-content">
      {renderStationKicker()}

      {/* Hero Presentation */}
      <header className="default-hero-card">
        <div className="default-hero-kicker">
          <span className="default-role-tag">{SKELETON_CONTENT.author.title.toUpperCase()}</span>
          <span className="default-univ-tag">BIT MESRA · 2023–27</span>
        </div>

        <h1 className="default-hero-title">Hey, I&apos;m {SKELETON_CONTENT.author.name}.</h1>

        <p className="default-hero-standfirst">
          At{" "}
          <Link href={SKELETON_CONTENT.currentRole.href} className="default-accent-link">
            {SKELETON_CONTENT.currentRole.company}
          </Link>
          . Previously{" "}
          <Link href="/resume#professional-experience">OZI</Link> and{" "}
          <Link href="/resume#research-experience">NIT Calicut</Link>.
        </p>

        <p className="default-hero-bio">{SKELETON_CONTENT.author.shortBio}</p>

        <div className="default-quick-buttons">
          <Link href="/projects" className="default-btn-primary" style={{ backgroundColor: skin.accent }}>
            <span>Projects</span>
            <ArrowRight width={13} height={13} />
          </Link>
          <Link href="/resume" className="default-btn-secondary">
            <span>Resume</span>
            <ArrowUpRight width={13} height={13} />
          </Link>
          <Link href="/terminal" className="default-btn-secondary">
            <Terminal width={13} height={13} />
            <span>Terminal</span>
          </Link>
        </div>

        {renderSocials()}
      </header>

      {/* Projects Grid */}
      <section className="default-section">
        <div className="default-section-header">
          <h2 className="default-section-title">Featured Systems &amp; Inventions</h2>
          <Link href="/projects" className="default-view-all" style={{ color: skin.accent }}>
            <span>All projects</span>
            <ArrowRight width={13} height={13} />
          </Link>
        </div>

        <div className="default-projects-grid">
          {SKELETON_CONTENT.featuredProjects.map((proj) => (
            <article key={proj.slug} className="default-project-card">
              <div className="default-proj-head">
                <div>
                  <h3 className="default-proj-title">
                    <Link href={proj.href}>{proj.title}</Link>
                  </h3>
                  <p className="default-proj-sub">{proj.subtitle}</p>
                </div>
                <div className="default-proj-links">
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="default-icon-link"
                      aria-label={`${proj.title} GitHub`}
                    >
                      <Code width={14} height={14} />
                    </a>
                  )}
                  <Link href={proj.href} className="default-icon-link" aria-label={`${proj.title} page`}>
                    <ArrowUpRight width={14} height={14} />
                  </Link>
                </div>
              </div>
              <p className="default-proj-desc">{proj.description}</p>
              <div className="default-tech-tags">
                {proj.tech.map((t) => (
                  <span key={t} className="default-tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience Ledger */}
      <section className="default-section">
        <div className="default-section-header">
          <h2 className="default-section-title">Experience &amp; Track Record</h2>
          <Link href="/resume" className="default-view-all" style={{ color: skin.accent }}>
            <span>Resume</span>
            <ArrowRight width={13} height={13} />
          </Link>
        </div>

        <div className="default-experience-stack">
          <div className="default-role-card is-active">
            <div className="default-role-header">
              <span className="default-company-name">
                <Link href={SKELETON_CONTENT.currentRole.href}>
                  {SKELETON_CONTENT.currentRole.company}
                </Link>
              </span>
              <span className="default-period">{SKELETON_CONTENT.currentRole.period}</span>
            </div>
            <h4 className="default-role-title">{SKELETON_CONTENT.currentRole.role}</h4>
            <p className="default-role-desc">{SKELETON_CONTENT.currentRole.description}</p>
          </div>

          {SKELETON_CONTENT.previousRoles.map((r) => (
            <div key={r.company} className="default-role-card">
              <div className="default-role-header">
                <span className="default-company-name">
                  <Link href={r.href}>{r.company}</Link>
                </span>
                <span className="default-period">{r.period}</span>
              </div>
              <h4 className="default-role-title">{r.role}</h4>
              <p className="default-role-desc">{r.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
