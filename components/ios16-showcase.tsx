"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconBook2,
  IconBrandGithub,
  IconBriefcase,
  IconChevronRight,
  IconCode,
  IconCpu,
  IconFileText,
  IconFolder,
  IconGitBranch,
  IconMail,
  IconPalette,
  IconPlayerPlay,
  IconSparkles,
  IconTerminal2,
  IconWifi,
  IconWorld,
} from "@tabler/icons-react";
import { SKELETON_CONTENT } from "@/lib/content-skeleton";
import { AppleLiquidGlassStage } from "@/components/apple-liquid-glass";

const FIGMA_COLOR_GRID = [
  "#fefffe", "#ebebeb", "#d6d6d6", "#c2c2c2", "#adadad", "#999999", "#858585", "#707070", "#5c5c5c", "#474747", "#333333", "#000000",
  "#00374a", "#011d57", "#11053b", "#2e063d", "#3c071b", "#5c0701", "#5a1c00", "#583300", "#563d00", "#666100", "#4f5504", "#263e0f",
  "#004d65", "#012f7b", "#1a0a52", "#450d59", "#551029", "#831100", "#7b2900", "#7a4a00", "#785800", "#8d8602", "#6f760a", "#38571a",
  "#016e8f", "#0042a9", "#2c0977", "#61187c", "#791a3d", "#b51a00", "#ad3e00", "#a96800", "#a67b01", "#c4bc00", "#9ba50e", "#4e7a27",
  "#008cb4", "#0056d6", "#371a94", "#7a219e", "#99244f", "#e22400", "#da5100", "#d38301", "#d19d01", "#f5ec00", "#c3d117", "#669d34",
  "#00a1d8", "#0061fd", "#4d22b2", "#982abc", "#b92d5d", "#ff4015", "#ff6a00", "#ffab01", "#fcc700", "#fefb41", "#d9ec37", "#76bb40",
  "#01c7fc", "#3a87fd", "#5e30eb", "#be38f3", "#e63b7a", "#fe6250", "#fe8648", "#feb43f", "#fecb3e", "#fff76b", "#e4ef65", "#96d35f",
  "#52d6fc", "#74a7ff", "#864ffd", "#d357fe", "#ee719e", "#ff8c82", "#fea57d", "#fec777", "#fed977", "#fff994", "#eaf28f", "#b1dd8b",
  "#93e3fc", "#a7c6ff", "#b18cfe", "#e292fe", "#f4a4c0", "#ffb5af", "#ffc5ab", "#fed9a8", "#fde4a8", "#fffbb9", "#f1f7b7", "#cde8b5",
  "#cbf0ff", "#d2e2fe", "#d8c9fe", "#efcafe", "#f9d3e0", "#ffdad8", "#ffe2d6", "#feecd4", "#fef1d5", "#fdfbdd", "#f6fadb", "#deeed4",
];

const INITIAL_SAVED_SWATCHES = [
  "#007aff",
  "#b18cfe",
  "#ee719e",
  "#4d22b2",
  "#d8c9fe",
  "#ffab01",
  "#ff8c82",
  "#ff4015",
  "#fe6250",
];

const WORLD_CLOCKS = [
  { city: "Bengaluru", code: "BLR", offset: "Today · +0HRS", hourAngle: 290, minAngle: 246 },
  { city: "Cupertino", code: "SF", offset: "Yesterday · -13.5HRS", hourAngle: 245, minAngle: 66 },
  { city: "Tokyo", code: "TYO", offset: "Today · +3.5HRS", hourAngle: 35, minAngle: 66 },
];

type WidgetTab = "featured" | "experience" | "stack";
type PickerMode = "Grid" | "Spectrum" | "Slider";

export function Ios16Showcase() {
  const [islandOpen, setIslandOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<WidgetTab>("featured");
  const [colorSheetOpen, setColorSheetOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [pickerMode, setPickerMode] = useState<PickerMode>("Grid");
  const [selectedColor, setSelectedColor] = useState("#007aff");
  const [glassBlur, setGlassBlur] = useState(0.09);
  const [glassRefraction, setGlassRefraction] = useState(0.78);
  const [opacity, setOpacity] = useState(100);
  const [savedSwatches, setSavedSwatches] = useState(INITIAL_SAVED_SWATCHES);

  const searchableItems = [
    ...SKELETON_CONTENT.featuredProjects.map((p) => ({
      title: p.title,
      desc: p.subtitle,
      href: p.href,
    })),
    { title: "Projects", desc: "All systems & web projects", href: "/projects" },
    { title: "Open Source", desc: "Contributions & PRs", href: "/oss" },
    { title: "Resume", desc: "Experience & education", href: "/resume" },
    { title: "Journal", desc: "Engineering notes", href: "/journal" },
    { title: "Blog", desc: "Articles & writeups", href: "/blog" },
  ].filter(
    (item) =>
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSaveSwatch = () => {
    if (!savedSwatches.includes(selectedColor)) {
      setSavedSwatches((prev) => [...prev.slice(0, 8), selectedColor]);
    }
  };

  return (
    <AppleLiquidGlassStage
      className="apple-stage"
      style={{ "--ios-accent": selectedColor } as React.CSSProperties}
      refractionTrigger={`${selectedColor}-${activeTab}-${islandOpen}-${colorSheetOpen}-${searchOpen}-${glassBlur}-${glassRefraction}`}
    >
      {/* Non-glass full-bleed background scene captured by WebGL Liquid Glass */}
      <img
        src="/ios16/wallpaper.webp"
        alt=""
        className="apple-wallpaper-bg"
      />
      <div className="apple-ambient-scrim" aria-hidden="true" />
      <div className="apple-ambient-type" aria-hidden="true">
        <span className="apple-hello-word">hello</span>
        <small>Dheeraj Jha · @tomlin7</small>
      </div>

      {/* 1. Dynamic Island / macOS Menu Status Pill (Liquid Glass) */}
      <button
        type="button"
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 26,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.08,
          specular: 0.48,
          fresnel: 1.0,
          button: true,
        })}
        className={`apple-glass apple-island-bar${islandOpen ? " is-expanded" : ""}`}
        onClick={() => setIslandOpen((prev) => !prev)}
        aria-expanded={islandOpen}
        aria-label="Toggle live status"
      >
        <span className="apple-island-time">9:41 AM</span>
        <span className="apple-island-pill">
          <span
            className="apple-island-dot"
            style={{ backgroundColor: selectedColor }}
          />
          <span className="apple-island-label">
            {islandOpen
              ? "Valura.Ai · CTO's Office — Building AI Gateway & Hiroshi OS"
              : "Valura.Ai · CTO's Office"}
          </span>
        </span>
        <img
          src="/ios16/signal-wifi-battery.svg"
          alt="Signal, Wi-Fi, and battery"
          className="apple-status-svg"
        />
      </button>

      {/* 2. Hero Identity Liquid Glass Widget */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.08,
          specular: 0.45,
          fresnel: 1.0,
        })}
        className="apple-glass apple-hero-widget"
        aria-label="Introduction"
      >
        <div className="apple-widget-top">
          <span
            className="apple-accent-pill"
            style={{ backgroundColor: selectedColor }}
          >
            CSE &apos;27 · BIT Mesra
          </span>
          <span className="apple-meta-text">Bengaluru / Ranchi</span>
        </div>

        <h1 className="apple-hero-title">{SKELETON_CONTENT.author.name}</h1>
        <p className="apple-hero-sub">
          Systems &amp; Full-Stack Engineer · @tomlin7
        </p>
        <p className="apple-hero-desc">{SKELETON_CONTENT.author.shortBio}</p>

        <div className="apple-hero-actions">
          <Link
            href="/resume"
            className="apple-cta-primary"
            style={{ backgroundColor: selectedColor }}
          >
            Resume
          </Link>
          <Link href="/projects" className="apple-cta-secondary">
            Explore Work
          </Link>
          <a
            href="https://github.com/tomlin7"
            target="_blank"
            rel="noopener noreferrer"
            className="apple-cta-secondary"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* 3. macOS Control Center Liquid Glass Widget (Image 2 Inspired) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.09,
          specular: 0.48,
          fresnel: 1.0,
        })}
        className="apple-glass apple-cc-widget"
        aria-label="Control Center"
      >
        <div className="apple-cc-top-grid">
          <div className="apple-cc-pills-col">
            <div className="apple-cc-capsule">
              <span
                className="apple-cc-circle-icon"
                style={{ backgroundColor: selectedColor }}
              >
                <IconWifi size={15} stroke={2} />
              </span>
              <div className="apple-cc-cap-text">
                <strong>Status</strong>
                <span>Available · 4,766+ commits</span>
              </div>
            </div>

            <div className="apple-cc-capsule">
              <span className="apple-cc-circle-icon is-subtle">
                <IconSparkles size={15} stroke={2} />
              </span>
              <div className="apple-cc-cap-text">
                <strong>Focus</strong>
                <span>Systems &amp; AI · 8.44 CGPA</span>
              </div>
            </div>
          </div>

          <Link href="/projects/hiroshi-os" className="apple-cc-media-card">
            <div className="apple-cc-album">
              <IconCpu size={20} stroke={1.8} />
            </div>
            <div className="apple-cc-media-meta">
              <strong>Hiroshi OS</strong>
              <span>Rust Microkernel</span>
            </div>
            <div className="apple-cc-play-row">
              <IconPlayerPlay size={14} stroke={2} />
              <span>Open</span>
            </div>
          </Link>
        </div>

        {/* Live Optical Liquid Glass Sliders */}
        <div className="apple-cc-slider-card">
          <div className="apple-cc-slider-head">
            <span>Glass Blur</span>
            <span>{Math.round(glassBlur * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={0.4}
            step={0.01}
            value={glassBlur}
            onChange={(e) => setGlassBlur(Number(e.target.value))}
            className="apple-cc-range"
            aria-label="Glass Blur"
          />
        </div>

        <div className="apple-cc-slider-card">
          <div className="apple-cc-slider-head">
            <span>Refraction</span>
            <span>{Math.round(glassRefraction * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={1.2}
            step={0.02}
            value={glassRefraction}
            onChange={(e) => setGlassRefraction(Number(e.target.value))}
            className="apple-cc-range"
            aria-label="Glass Refraction"
          />
        </div>

        <div className="apple-cc-bottom-row">
          <button
            type="button"
            className="apple-cc-round-btn"
            onClick={() => setColorSheetOpen(true)}
            aria-label="Open Apple ColorPicker"
            title="Colors"
          >
            <IconPalette size={17} stroke={1.8} />
          </button>
          <Link href="/projects" className="apple-cc-round-btn" aria-label="Projects">
            <IconFolder size={17} stroke={1.8} />
          </Link>
          <Link href="/terminal" className="apple-cc-round-btn" aria-label="Terminal">
            <IconTerminal2 size={17} stroke={1.8} />
          </Link>
          <a href="mailto:hello@tomlin7.com" className="apple-cc-round-btn" aria-label="Mail">
            <IconMail size={17} stroke={1.8} />
          </a>
        </div>
      </section>

      {/* 4. Draggable World Clocks & Telemetry Glass Widget (Image 1 Inspired) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          blurAmount: glassBlur,
          refraction: glassRefraction + 0.08,
          chromAberration: 0.1,
          specular: 0.5,
          fresnel: 1.0,
          floating: true,
        })}
        className="apple-glass apple-clocks-widget"
        aria-label="World Clocks (Drag me)"
      >
        <div className="apple-widget-top">
          <span className="apple-kicker">WORLD CLOCKS</span>
          <span className="apple-meta-text">Drag glass panel</span>
        </div>

        <div className="apple-clocks-row">
          {WORLD_CLOCKS.map((clock) => (
            <div key={clock.code} className="apple-clock-item">
              <svg viewBox="0 0 64 64" className="apple-clock-svg" aria-hidden="true">
                <circle
                  cx="32"
                  cy="32"
                  r="29"
                  fill="rgba(255,255,255,0.12)"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                />
                <text
                  x="32"
                  y="20"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.75)"
                  fontSize="7"
                  fontWeight="700"
                >
                  {clock.code}
                </text>
                <line
                  x1="32"
                  y1="32"
                  x2="32"
                  y2="18"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${clock.hourAngle} 32 32)`}
                />
                <line
                  x1="32"
                  y1="32"
                  x2="32"
                  y2="12"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  transform={`rotate(${clock.minAngle} 32 32)`}
                />
                <circle cx="32" cy="32" r="2.5" fill={selectedColor} />
              </svg>
              <strong>{clock.city}</strong>
              <span>{clock.offset}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Reminders / DetailedTableView Glass Panel */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.08,
          specular: 0.42,
          fresnel: 1.0,
        })}
        className="apple-glass apple-table-panel"
        aria-label="Featured Work and Experience"
      >
        <div className="apple-segmented" role="tablist">
          {(
            [
              { id: "featured", label: "Featured" },
              { id: "experience", label: "Experience" },
              { id: "stack", label: "Stack" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`apple-seg-btn${activeTab === tab.id ? " is-active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "featured" && (
          <div className="apple-dt-card">
            {SKELETON_CONTENT.featuredProjects.map((project, idx) => (
              <Link
                key={project.slug}
                href={project.href}
                className={`apple-dt-cell${
                  idx === SKELETON_CONTENT.featuredProjects.length - 1
                    ? " is-last"
                    : ""
                }`}
              >
                <span className="apple-reminder-ring" />
                <div className="apple-dt-content">
                  <div className="apple-dt-texts">
                    <span className="apple-dt-label">{project.title}</span>
                    <span className="apple-dt-desc">
                      {project.subtitle} · {project.tech.join(" / ")}
                    </span>
                  </div>
                  <IconChevronRight
                    size={16}
                    stroke={2}
                    className="apple-dt-chevron"
                  />
                </div>
              </Link>
            ))}
          </div>
        )}

        {activeTab === "experience" && (
          <div className="apple-dt-card">
            {[SKELETON_CONTENT.currentRole, ...SKELETON_CONTENT.previousRoles].map(
              (role, idx, arr) => (
                <Link
                  key={`${role.company}-${role.period}`}
                  href={role.href}
                  className={`apple-dt-cell${idx === arr.length - 1 ? " is-last" : ""}`}
                >
                  <span className="apple-reminder-ring" />
                  <div className="apple-dt-content">
                    <div className="apple-dt-texts">
                      <span className="apple-dt-label">
                        {role.company} — {role.role}
                      </span>
                      <span className="apple-dt-desc">
                        {role.period} · {role.description}
                      </span>
                    </div>
                    <IconChevronRight
                      size={16}
                      stroke={2}
                      className="apple-dt-chevron"
                    />
                  </div>
                </Link>
              ),
            )}
          </div>
        )}

        {activeTab === "stack" && (
          <div className="apple-stack-chips">
            {[
              ...SKELETON_CONTENT.skills.languages,
              ...SKELETON_CONTENT.skills.systems,
              ...SKELETON_CONTENT.skills.webAndDesktop,
            ].map((skill) => (
              <span key={skill} className="apple-skill-chip">
                {skill}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* 6. Apple Squircle App Grid (Liquid Glass) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.08,
          specular: 0.42,
          fresnel: 1.0,
        })}
        className="apple-glass apple-apps-panel"
        aria-label="Applications"
      >
        <div className="apple-widget-top">
          <span className="apple-kicker">APPLICATIONS</span>
          <span className="apple-meta-text">8 Modules</span>
        </div>

        <div className="apple-app-grid">
          <Link href="/projects/hiroshi-os" className="apple-app-item">
            <div className="apple-squircle is-dark">
              <IconCpu size={28} stroke={1.75} />
            </div>
            <span>Hiroshi OS</span>
          </Link>
          <Link href="/projects/biscuit" className="apple-app-item">
            <div className="apple-squircle is-amber">
              <IconCode size={28} stroke={1.75} />
            </div>
            <span>Biscuit</span>
          </Link>
          <Link href="/projects/quorumkv" className="apple-app-item">
            <div className="apple-squircle is-indigo">
              <IconGitBranch size={28} stroke={1.75} />
            </div>
            <span>QuorumKV</span>
          </Link>
          <Link href="/resume" className="apple-app-item">
            <div className="apple-squircle is-red">
              <IconFileText size={28} stroke={1.75} />
            </div>
            <span>Resume</span>
          </Link>
          <Link href="/projects" className="apple-app-item">
            <div className="apple-squircle is-blue">
              <IconFolder size={28} stroke={1.75} />
            </div>
            <span>Projects</span>
          </Link>
          <Link href="/oss" className="apple-app-item">
            <div className="apple-squircle is-green">
              <IconWorld size={28} stroke={1.75} />
            </div>
            <span>Open Source</span>
          </Link>
          <Link href="/journal" className="apple-app-item">
            <div className="apple-squircle is-yellow">
              <IconBook2 size={28} stroke={1.75} />
            </div>
            <span>Journal</span>
          </Link>
          <Link href="/blog" className="apple-app-item">
            <div className="apple-squircle is-teal">
              <IconBriefcase size={28} stroke={1.75} />
            </div>
            <span>Blog</span>
          </Link>
        </div>
      </section>

      {/* 7. Floating Liquid Glass Dock */}
      <nav
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 34,
          blurAmount: glassBlur,
          refraction: Math.min(1.2, glassRefraction + 0.08),
          chromAberration: 0.1,
          specular: 0.52,
          fresnel: 1.0,
        })}
        className="apple-glass apple-dock"
        aria-label="Apple Dock"
      >
        <button
          type="button"
          className="apple-dock-search"
          onClick={() => setSearchOpen(true)}
          aria-label="Spotlight Search"
        >
          <img src="/ios16/search.svg" alt="" width={13} height={13} />
          <span>Search</span>
        </button>

        <div className="apple-dock-divider" />

        <a
          href="https://github.com/tomlin7"
          target="_blank"
          rel="noopener noreferrer"
          className="apple-dock-btn"
          aria-label="GitHub"
        >
          <div className="apple-squircle is-dark">
            <IconBrandGithub size={24} stroke={1.75} />
          </div>
        </a>
        <Link href="/projects" className="apple-dock-btn" aria-label="Projects">
          <div className="apple-squircle is-blue">
            <IconFolder size={24} stroke={1.75} />
          </div>
        </Link>
        <Link href="/terminal" className="apple-dock-btn" aria-label="Terminal">
          <div className="apple-squircle is-green">
            <IconTerminal2 size={24} stroke={1.75} />
          </div>
        </Link>
        <a
          href="mailto:hello@tomlin7.com"
          className="apple-dock-btn"
          aria-label="Email"
        >
          <div className="apple-squircle is-indigo">
            <IconMail size={24} stroke={1.75} />
          </div>
        </a>
      </nav>

      {/* Figma ColorPicker Sheet Modal */}
      {colorSheetOpen && (
        <div
          className="apple-modal-backdrop"
          onClick={() => setColorSheetOpen(false)}
        >
          <div
            className="ios16-colorpicker"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ios16-cp-header">
              <img
                src="/ios16/eyedropper.svg"
                alt="Eyedropper"
                width={19}
                height={19}
              />
              <span className="ios16-cp-title">Colors</span>
              <button
                type="button"
                className="ios16-cp-close"
                onClick={() => setColorSheetOpen(false)}
                aria-label="Close Colors"
              >
                <img src="/ios16/close.svg" alt="" width={30} height={30} />
              </button>
            </div>

            <div className="ios16-segmented" role="tablist">
              {(["Grid", "Spectrum", "Slider"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={pickerMode === mode}
                  className={`ios16-seg-btn${pickerMode === mode ? " is-active" : ""}`}
                  onClick={() => setPickerMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>

            {pickerMode === "Grid" && (
              <div className="ios16-color-grid">
                {FIGMA_COLOR_GRID.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className={`ios16-color-block${selectedColor === hex ? " is-selected" : ""}`}
                    style={{ backgroundColor: hex }}
                    onClick={() => setSelectedColor(hex)}
                    aria-label={`Select color ${hex}`}
                  />
                ))}
              </div>
            )}

            {pickerMode === "Spectrum" && (
              <div className="ios16-spectrum-box">
                <input
                  type="color"
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="ios16-native-color"
                  aria-label="Pick custom color"
                />
                <span>Selected: {selectedColor}</span>
              </div>
            )}

            {pickerMode === "Slider" && (
              <div className="ios16-slider-box">
                <div className="ios16-preset-row">
                  {["#007aff", "#3a87fd", "#5e30eb", "#ff4015", "#76bb40", "#feb43f"].map(
                    (c) => (
                      <button
                        key={c}
                        type="button"
                        className="ios16-preset-chip"
                        style={{ backgroundColor: c }}
                        onClick={() => setSelectedColor(c)}
                      >
                        {c}
                      </button>
                    ),
                  )}
                </div>
              </div>
            )}

            <div className="ios16-opacity-meter">
              <span className="ios16-opacity-label">OPACITY</span>
              <div className="ios16-opacity-row">
                <div className="ios16-opacity-track">
                  <div
                    className="ios16-opacity-checker"
                    style={{ backgroundImage: "url('/ios16/tiled-bg.png')" }}
                  />
                  <div
                    className="ios16-opacity-grad"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${selectedColor} 86%)`,
                    }}
                  />
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                    className="ios16-opacity-input"
                    aria-label="Opacity"
                  />
                  <img
                    src="/ios16/opacity-selector.svg"
                    alt=""
                    className="ios16-opacity-thumb"
                    style={{ left: `calc(${((opacity - 20) / 80) * 100}% - 16px)` }}
                  />
                </div>
                <div className="ios16-opacity-val">{opacity}%</div>
              </div>
              <div className="ios16-opacity-divider" />
            </div>

            <div className="ios16-saved-row">
              <div
                className="ios16-swatch-preview"
                style={{
                  backgroundColor: selectedColor,
                  opacity: opacity / 100,
                }}
              />
              <div className="ios16-saved-grid">
                {savedSwatches.slice(0, 9).map((swatch) => (
                  <button
                    key={swatch}
                    type="button"
                    className={`ios16-saved-dot${selectedColor === swatch ? " is-selected" : ""}`}
                    style={{ backgroundColor: swatch }}
                    onClick={() => setSelectedColor(swatch)}
                    aria-label={`Saved swatch ${swatch}`}
                  />
                ))}
                <button
                  type="button"
                  className="ios16-saved-add"
                  onClick={handleSaveSwatch}
                  aria-label="Save current color"
                >
                  <img src="/ios16/icon-add.svg" alt="" width={30} height={30} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Spotlight Search Modal */}
      {searchOpen && (
        <div
          className="apple-modal-backdrop"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="apple-spotlight-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ios16-spotlight-bar">
              <img src="/ios16/search.svg" alt="" width={14} height={14} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Spotlight Search — Projects, Pages, Notes..."
                autoFocus
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
              >
                Done
              </button>
            </div>
            <div className="ios16-spotlight-list">
              {searchableItems.map((item) => (
                <Link
                  key={`${item.href}-${item.title}`}
                  href={item.href}
                  className="ios16-spotlight-row"
                  onClick={() => setSearchOpen(false)}
                >
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                  <IconChevronRight size={16} stroke={2} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </AppleLiquidGlassStage>
  );
}
