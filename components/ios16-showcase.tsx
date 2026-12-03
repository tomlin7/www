"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen2,
  Briefcase,
  ChevronRight,
  Code,
  Cpu,
  FileText,
  Folder,
  GitBranch,
  Globe,
  Mail,
  Terminal,
} from "@mojilibrary/react";
import { SKELETON_CONTENT } from "@/lib/content-skeleton";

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
  "#000000",
  "#b18cfe",
  "#ee719e",
  "#4d22b2",
  "#d8c9fe",
  "#ffab01",
  "#ff8c82",
  "#ff4015",
  "#fe6250",
];

const HOURS = [5, 6, 7, 8, 9, 10, 11, 12, 1];
const MINUTES = [37, 38, 39, 40, 41, 42, 43, 44, 45];

type PickerMode = "Grid" | "Spectrum" | "Slider";

export function Ios16Showcase() {
  const [islandOpen, setIslandOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [pickerMode, setPickerMode] = useState<PickerMode>("Grid");
  const [selectedColor, setSelectedColor] = useState("#3a87fd");
  const [opacity, setOpacity] = useState(100);
  const [savedSwatches, setSavedSwatches] = useState(INITIAL_SAVED_SWATCHES);
  const [hour, setHour] = useState(9);
  const [minute, setMinute] = useState(41);
  const [period, setPeriod] = useState<"AM" | "PM">("AM");

  const formattedTime = `${hour}:${String(minute).padStart(2, "0")}`;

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
    <div
      className="ios16-canvas"
      style={{ "--ios-accent": selectedColor } as React.CSSProperties}
    >
      <main id="main-content" className="ios16-stage">
        {/* LEFT: Exact Figma iPhone 14 Pro Homescreen (393 x 852) */}
        <section className="ios16-phone-bezel" aria-label="iOS 16 Homescreen">
          <div className="ios16-homescreen">
            {/* Wallpaper */}
            <img
              src="/ios16/wallpaper.webp"
              alt=""
              className="ios16-wallpaper"
            />

            {/* Status Bar (59px) with Dynamic Island */}
            <header className="ios16-statusbar">
              <div className="ios16-status-left">
                <span className="ios16-status-time">{formattedTime}</span>
              </div>

              <button
                type="button"
                className={`ios16-island${islandOpen ? " is-expanded" : ""}`}
                onClick={() => setIslandOpen((prev) => !prev)}
                aria-expanded={islandOpen}
                aria-label="Toggle Dynamic Island"
              >
                {!islandOpen ? (
                  <>
                    <span className="ios16-island-truedepth" />
                    <span className="ios16-island-facetime" />
                  </>
                ) : (
                  <div className="ios16-island-live">
                    <span
                      className="ios16-island-dot"
                      style={{ backgroundColor: selectedColor }}
                    />
                    <div className="ios16-island-copy">
                      <strong>Valura.Ai · CTO&apos;s Office</strong>
                      <span>AI Gateway &amp; Hiroshi OS</span>
                    </div>
                  </div>
                )}
              </button>

              <div className="ios16-status-right">
                <img
                  src="/ios16/signal-wifi-battery.svg"
                  alt="Signal, Wi-Fi, and battery"
                  className="ios16-status-svg"
                />
              </div>
            </header>

            {/* Exact Figma Asymmetric Homescreen Grid */}
            <div className="ios16-apps-widgets">
              {/* Row 1: Small Widget (158x158) + 2x2 App Icons */}
              <div className="ios16-row-split">
                <div className="ios16-widget-wrap">
                  <Link href="/resume" className="ios16-widget-small">
                    <div className="ios16-w-top">
                      <span
                        className="ios16-w-pill"
                        style={{ backgroundColor: selectedColor }}
                      >
                        CSE &apos;27
                      </span>
                      <span className="ios16-w-meta">@tomlin7</span>
                    </div>
                    <h1 className="ios16-w-name">
                      {SKELETON_CONTENT.author.name}
                    </h1>
                    <p className="ios16-w-sub">
                      Systems &amp; Full-Stack Engineer · Bengaluru
                    </p>
                  </Link>
                  <span className="ios16-icon-caption">About</span>
                </div>

                <div className="ios16-apps-2x2">
                  <div className="ios16-app-row">
                    <Link href="/projects/hiroshi-os" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <Cpu width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">Hiroshi OS</span>
                    </Link>
                    <Link href="/projects/biscuit" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <Code width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">Biscuit</span>
                    </Link>
                  </div>
                  <div className="ios16-app-row">
                    <Link href="/projects/quorumkv" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <GitBranch width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">QuorumKV</span>
                    </Link>
                    <Link href="/resume" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <FileText width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">Resume</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Row 2: 2x2 App Icons + Small Widget (158x158) */}
              <div className="ios16-row-split is-swapped">
                <div className="ios16-apps-2x2">
                  <div className="ios16-app-row">
                    <Link href="/projects" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <Folder width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">Projects</span>
                    </Link>
                    <Link href="/oss" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <Globe width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">Open Source</span>
                    </Link>
                  </div>
                  <div className="ios16-app-row">
                    <Link href="/journal" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <BookOpen2 width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">Journal</span>
                    </Link>
                    <Link href="/blog" className="ios16-app">
                      <div className="ios16-app-squircle">
                        <Briefcase width={26} height={26} />
                      </div>
                      <span className="ios16-icon-caption">Blog</span>
                    </Link>
                  </div>
                </div>

                <div className="ios16-widget-wrap">
                  <Link href="/oss" className="ios16-widget-small">
                    <div className="ios16-w-top">
                      <span className="ios16-w-kicker">GITHUB</span>
                      <span
                        className="ios16-w-dot"
                        style={{ backgroundColor: selectedColor }}
                      />
                    </div>
                    <div className="ios16-w-stat" style={{ color: selectedColor }}>
                      4,766+
                    </div>
                    <p className="ios16-w-sub">
                      Contributions · CGPA 8.44 · BIT Mesra
                    </p>
                  </Link>
                  <span className="ios16-icon-caption">Telemetry</span>
                </div>
              </div>

              {/* Row 3: Medium Widget (338x157) */}
              <div className="ios16-widget-wrap">
                <Link href="/resume" className="ios16-widget-medium">
                  <div className="ios16-w-top">
                    <span className="ios16-w-kicker">CURRENTLY AT</span>
                    <span className="ios16-w-meta">
                      {SKELETON_CONTENT.currentRole.period}
                    </span>
                  </div>
                  <div className="ios16-w-med-title">
                    {SKELETON_CONTENT.currentRole.company} ·{" "}
                    {SKELETON_CONTENT.currentRole.role}
                  </div>
                  <p className="ios16-w-med-desc">
                    {SKELETON_CONTENT.currentRole.description}
                  </p>
                  <div className="ios16-w-med-tags">
                    {SKELETON_CONTENT.skills.languages.slice(0, 4).map((lang) => (
                      <span key={lang} className="ios16-w-tag">
                        {lang}
                      </span>
                    ))}
                  </div>
                </Link>
                <span className="ios16-icon-caption">Experience</span>
              </div>
            </div>

            {/* Search Pill (Figma 78x28) */}
            <button
              type="button"
              className="ios16-search-pill"
              onClick={() => setSearchOpen(true)}
            >
              <img src="/ios16/search.svg" alt="" width={11} height={11} />
              <span>Search</span>
            </button>

            {/* Homescreen Dock (Figma 369x93) */}
            <nav className="ios16-dock" aria-label="iOS Dock">
              <a
                href="https://github.com/tomlin7"
                target="_blank"
                rel="noopener noreferrer"
                className="ios16-dock-icon"
                aria-label="GitHub"
              >
                <div className="ios16-app-squircle">
                  <GitBranch width={26} height={26} />
                </div>
              </a>
              <Link
                href="/projects"
                className="ios16-dock-icon"
                aria-label="Projects"
              >
                <div className="ios16-app-squircle">
                  <Folder width={26} height={26} />
                </div>
              </Link>
              <Link
                href="/terminal"
                className="ios16-dock-icon"
                aria-label="Terminal"
              >
                <div className="ios16-app-squircle">
                  <Terminal width={26} height={26} />
                </div>
              </Link>
              <a
                href="mailto:hello@tomlin7.com"
                className="ios16-dock-icon"
                aria-label="Mail"
              >
                <div className="ios16-app-squircle">
                  <Mail width={26} height={26} />
                </div>
              </a>
            </nav>

            {/* Spotlight Search Overlay inside iPhone */}
            {searchOpen && (
              <div className="ios16-spotlight-overlay">
                <div className="ios16-spotlight-bar">
                  <img src="/ios16/search.svg" alt="" width={14} height={14} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects, pages..."
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery("");
                    }}
                  >
                    Cancel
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
                      <ChevronRight width={16} height={16} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT: Exact Figma UI Kit Components (ColorPicker, TimePicker, DetailedTableView) */}
        <section className="ios16-kit-column" aria-label="iOS 16 Controls">
          {/* 1. Figma ColorPicker Sheet (393px) */}
          <div className="ios16-colorpicker">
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
                onClick={() => setSelectedColor("#3a87fd")}
                aria-label="Reset accent color"
                title="Reset to default iOS blue"
              >
                <img src="/ios16/close.svg" alt="" width={30} height={30} />
              </button>
            </div>

            {/* SegmentedPicker (Grid | Spectrum | Slider) */}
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

            {/* Color Selector Area */}
            {pickerMode === "Grid" && (
              <div className="ios16-color-grid" role="listbox" aria-label="iOS Color Grid">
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
                <span>Tap spectrum to set accent ({selectedColor})</span>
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

            {/* OPACITY Meter */}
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

            {/* Saved Swatch Selector */}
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

            <img
              src="/ios16/bottom-arrow.svg"
              alt=""
              className="ios16-cp-arrow"
              width={47}
              height={13}
            />
          </div>

          {/* 2. Figma TimePicker Wheel */}
          <div className="ios16-timepicker" aria-label="iOS Time Picker">
            <div className="ios16-tp-bar" />
            <div className="ios16-tp-cols">
              <div className="ios16-tp-col is-hours">
                {HOURS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    className={`ios16-tp-item${hour === h ? " is-active" : ""}`}
                    onClick={() => setHour(h)}
                  >
                    {h}
                  </button>
                ))}
              </div>
              <div className="ios16-tp-col is-mins">
                {MINUTES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`ios16-tp-item${minute === m ? " is-active" : ""}`}
                    onClick={() => setMinute(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="ios16-tp-col is-period">
                {(["AM", "PM"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`ios16-tp-item${period === p ? " is-active" : ""}`}
                    onClick={() => setPeriod(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Figma DetailedTableView */}
          <div className="ios16-detailed-table">
            <div className="ios16-dt-header">FEATURED WORK</div>
            <div className="ios16-dt-card">
              {SKELETON_CONTENT.featuredProjects.map((project, idx) => (
                <Link
                  key={project.slug}
                  href={project.href}
                  className={`ios16-dt-cell${
                    idx === SKELETON_CONTENT.featuredProjects.length - 1
                      ? " is-last"
                      : ""
                  }`}
                >
                  <div
                    className="ios16-dt-icon"
                    style={{ backgroundColor: selectedColor }}
                  >
                    <img src="/ios16/bell.svg" alt="" width={15} height={17} />
                  </div>
                  <div className="ios16-dt-content">
                    <div className="ios16-dt-texts">
                      <span className="ios16-dt-label">{project.title}</span>
                      <span className="ios16-dt-desc">
                        {project.subtitle} · {project.tech.join(", ")}
                      </span>
                    </div>
                    <ChevronRight
                      width={16}
                      height={16}
                      className="ios16-dt-chevron"
                    />
                  </div>
                </Link>
              ))}
            </div>
            <p className="ios16-dt-footer">
              Tap any row to open the full case study.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
