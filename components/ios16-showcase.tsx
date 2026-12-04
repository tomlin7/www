"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconBook2,
  IconBrandGithub,
  IconBriefcase,
  IconBrightness,
  IconBrightness2,
  IconChevronRight,
  IconCode,
  IconCpu,
  IconDroplet,
  IconDropletHalf2,
  IconFileText,
  IconFolder,
  IconGitBranch,
  IconMail,
  IconPalette,
  IconPhoto,
  IconPlayerPlay,
  IconSparkles,
  IconTerminal2,
  IconWorld,
} from "@tabler/icons-react";
import { SKELETON_CONTENT } from "@/lib/content-skeleton";
import {
  AppleLiquidGlassStage,
  useAppleWallpaper,
} from "@/components/apple-liquid-glass";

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
  "#0a84ff",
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
  { city: "Cupertino", code: "SF", offset: "Today\n-13.5HRS", hourAngle: 280, minAngle: 246 },
  { city: "Bengaluru", code: "BLR", offset: "Today\n+0HRS", hourAngle: 292, minAngle: 246 },
  { city: "Tokyo", code: "TOK", offset: "Tomorrow\n+3.5HRS", hourAngle: 35, minAngle: 66 },
  { city: "London", code: "LON", offset: "Today\n-5.5HRS", hourAngle: 195, minAngle: 246 },
];

const CALENDAR_DAYS = [
  null, 1, 2, 3, 4, 5, 6,
  7, 8, 9, 10, 11, 12, 13,
  14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27,
  28, 29, 30, 31,
];

const STACK_FORECAST = [
  { name: "Rust", role: "Kernel", score: "99%" },
  { name: "Go", role: "Raft", score: "96%" },
  { name: "TS", role: "Web", score: "98%" },
  { name: "Python", role: "AI/ML", score: "94%" },
  { name: "C++", role: "Sys", score: "91%" },
  { name: "Linux", role: "OS", score: "95%" },
];

type WidgetTab = "featured" | "experience" | "stack";
type PickerMode = "Grid" | "Spectrum" | "Slider";

export function Ios16Showcase() {
  const [islandOpen, setIslandOpen] = useState(false);
  const { wallpaper, wallpaperSrc, toggleWallpaper } = useAppleWallpaper();
  const [activeTab, setActiveTab] = useState<WidgetTab>("featured");
  const [colorSheetOpen, setColorSheetOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [pickerMode, setPickerMode] = useState<PickerMode>("Grid");
  const [selectedColor, setSelectedColor] = useState("#0a84ff");
  const [glassBlur, setGlassBlur] = useState(0.18);
  const [glassRefraction, setGlassRefraction] = useState(0.95);
  const [opacity, setOpacity] = useState(100);
  const [savedSwatches, setSavedSwatches] = useState(INITIAL_SAVED_SWATCHES);

  const blurPct = Math.round((glassBlur / 0.5) * 100);
  const refrPct = Math.round(((glassRefraction - 0.2) / 1.0) * 100);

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
      refractionTrigger={`${wallpaper}-${selectedColor}-${activeTab}-${islandOpen}-${colorSheetOpen}-${searchOpen}-${glassBlur}-${glassRefraction}`}
    >
      {/* Non-glass full-bleed wallpaper matching root coordinate space (no fixed offset) */}
      <img src={wallpaperSrc} alt="" className="apple-wallpaper-bg" />
      <div className="apple-ambient-scrim" aria-hidden="true" />

      {/* 1. macOS Menu / Dynamic Island Capsule */}
      <button
        type="button"
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 24,
          zRadius: 28,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.1,
          button: true,
        })}
        className={`apple-glass apple-island-bar${islandOpen ? " is-expanded" : ""}`}
        onClick={() => setIslandOpen((prev) => !prev)}
        aria-expanded={islandOpen}
        aria-label="Toggle live status"
      >
        <span className="apple-island-brand">Dheeraj C. · @tomlin7</span>
        <span className="apple-island-pill">
          <span
            className="apple-island-dot"
            style={{ backgroundColor: selectedColor }}
          />
          <span className="apple-island-label">
            {islandOpen
              ? "Valura.Ai · CTO's Office — AI Gateway & Hiroshi OS"
              : "Valura.Ai · CTO's Office"}
          </span>
        </span>
        <span className="apple-island-right">
          <img
            src="/ios16/signal-wifi-battery.svg"
            alt="Signal, Wi-Fi, and battery"
            className="apple-status-svg"
          />
          <span className="apple-island-time">Sat Dec 5 · 9:41 AM</span>
        </span>
      </button>

      {/* 2. World Clocks Widget (Image 1 Top Wide Glass Card — 4 Analog Clocks, Draggable) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          zRadius: 38,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.1,
          floating: true,
        })}
        className="apple-glass apple-world-clocks"
        aria-label="World Clocks (Drag to refract)"
      >
        <div className="apple-clocks-4">
          {WORLD_CLOCKS.map((clock) => (
            <div key={clock.code} className="apple-clock-dial">
              <svg viewBox="0 0 68 68" className="apple-dial-svg" aria-hidden="true">
                <circle
                  cx="34"
                  cy="34"
                  r="31"
                  fill="rgba(255,255,255,0.12)"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="1"
                />
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const x1 = 34 + Math.sin(angle) * 26;
                  const y1 = 34 - Math.cos(angle) * 26;
                  const x2 = 34 + Math.sin(angle) * 28.5;
                  const y2 = 34 - Math.cos(angle) * 28.5;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="rgba(255,255,255,0.65)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  );
                })}
                <text
                  x="34"
                  y="21"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.8)"
                  fontSize="7"
                  fontWeight="700"
                >
                  {clock.code}
                </text>
                <line
                  x1="34"
                  y1="34"
                  x2="34"
                  y2="20"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${clock.hourAngle} 34 34)`}
                />
                <line
                  x1="34"
                  y1="34"
                  x2="34"
                  y2="13"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  transform={`rotate(${clock.minAngle} 34 34)`}
                />
                <circle cx="34" cy="34" r="2.5" fill="#ffffff" />
              </svg>
              <strong>{clock.city}</strong>
              <span>{clock.offset}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. macOS Tahoe Control Center Widget (Image 2 Inspired with Real White Capsule Sliders) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          zRadius: 38,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.12,
          floating: true,
        })}
        className="apple-glass apple-cc-widget"
        aria-label="macOS Control Center"
      >
        <div className="apple-cc-top-grid">
          <div className="apple-cc-pills-col">
            <button
              type="button"
              className="apple-cc-capsule is-clickable"
              onClick={toggleWallpaper}
            >
              <span
                className="apple-cc-circle-icon"
                style={{ backgroundColor: selectedColor }}
              >
                <IconPhoto size={15} stroke={2} />
              </span>
              <div className="apple-cc-cap-text">
                <strong>Wallpaper</strong>
                <span>
                  {wallpaper === "sunset" ? "Sunset Surf" : "Tahoe Wave"}
                </span>
              </div>
            </button>

            <div className="apple-cc-capsule">
              <span className="apple-cc-circle-icon is-subtle">
                <IconSparkles size={15} stroke={2} />
              </span>
              <div className="apple-cc-cap-text">
                <strong>Focus</strong>
                <span>Systems &amp; AI</span>
              </div>
            </div>
          </div>

          <Link href="/projects/hiroshi-os" className="apple-cc-media-card">
            <div className="apple-cc-album">
              <IconCpu size={19} stroke={1.8} />
            </div>
            <div className="apple-cc-media-meta">
              <strong>Hiroshi OS</strong>
              <span>Rust Microkernel</span>
            </div>
            <div className="apple-cc-play-row">
              <IconPlayerPlay size={13} stroke={2} />
              <span>Open Build</span>
            </div>
          </Link>
        </div>

        {/* Authentic Apple White-Fill Capsule Slider #1: Glass Blur */}
        <div className="apple-cc-slider-wrap">
          <div className="apple-cc-slider-label">
            <span>Frost Blur</span>
            <span>{blurPct}%</span>
          </div>
          <div className="apple-pill-slider">
            <div
              className="apple-pill-fill"
              style={{ width: `${Math.max(12, blurPct)}%` }}
            />
            <span className="apple-pill-icon-left">
              <IconBrightness size={14} stroke={2} />
            </span>
            <span
              className="apple-pill-knob"
              style={{ left: `calc(${Math.max(12, blurPct)}% - 12px)` }}
            />
            <span className="apple-pill-icon-right">
              <IconBrightness2 size={14} stroke={2} />
            </span>
            <input
              type="range"
              min={0}
              max={0.5}
              step={0.01}
              value={glassBlur}
              onChange={(e) => setGlassBlur(Number(e.target.value))}
              className="apple-pill-input"
              aria-label="Frost Blur"
            />
          </div>
        </div>

        {/* Authentic Apple White-Fill Capsule Slider #2: Optical Refraction */}
        <div className="apple-cc-slider-wrap">
          <div className="apple-cc-slider-label">
            <span>Refraction</span>
            <span>{refrPct}%</span>
          </div>
          <div className="apple-pill-slider">
            <div
              className="apple-pill-fill"
              style={{ width: `${Math.max(12, refrPct)}%` }}
            />
            <span className="apple-pill-icon-left">
              <IconDroplet size={14} stroke={2} />
            </span>
            <span
              className="apple-pill-knob"
              style={{ left: `calc(${Math.max(12, refrPct)}% - 12px)` }}
            />
            <span className="apple-pill-icon-right">
              <IconDropletHalf2 size={14} stroke={2} />
            </span>
            <input
              type="range"
              min={0.2}
              max={1.2}
              step={0.02}
              value={glassRefraction}
              onChange={(e) => setGlassRefraction(Number(e.target.value))}
              className="apple-pill-input"
              aria-label="Optical Refraction"
            />
          </div>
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

      {/* Calendar Square Widget (Image 1 Mid-Left Exact Style) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          zRadius: 38,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.12,
          floating: true,
        })}
        className="apple-glass apple-cal-widget"
        aria-label="Calendar"
      >
        <div className="apple-cal-month">DECEMBER</div>
        <div className="apple-cal-weekdays">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="apple-cal-grid">
          {CALENDAR_DAYS.map((day, idx) => (
            <span
              key={idx}
              className={`apple-cal-day${day === 5 ? " is-today" : ""}`}
            >
              {day ?? ""}
            </span>
          ))}
        </div>
      </section>

      {/* Reminders / Active Builds Square Widget (Image 1 Mid-Right Exact Style) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          zRadius: 38,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.12,
          floating: true,
        })}
        className="apple-glass apple-reminders-widget"
        aria-label="Active Reminders"
      >
        <div className="apple-rem-head">
          <span>Projects</span>
          <strong>3</strong>
        </div>
        <div className="apple-rem-list">
          {SKELETON_CONTENT.featuredProjects.slice(0, 3).map((proj) => (
            <Link key={proj.slug} href={proj.href} className="apple-rem-item">
              <span className="apple-rem-circle" />
              <span className="apple-rem-title">{proj.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Wide Hero & Telemetry Forecast Widget (Image 1 Bottom Weather Card Style!) */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          zRadius: 38,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.12,
          floating: true,
        })}
        className="apple-glass apple-weather-hero"
        aria-label="Developer Identity and Stack"
      >
        <div className="apple-wh-top">
          <div>
            <div className="apple-wh-loc">Dheeraj C. · @tomlin7</div>
            <div className="apple-wh-big">4,766+</div>
          </div>
          <div className="apple-wh-right">
            <span className="apple-wh-cond">Systems &amp; Full-Stack</span>
            <span className="apple-wh-hl">CGPA 8.44 · Valura.Ai</span>
            <div className="apple-wh-actions">
              <Link
                href="/resume"
                className="apple-cta-primary"
                style={{ backgroundColor: selectedColor }}
              >
                Resume
              </Link>
              <Link href="/projects" className="apple-cta-secondary">
                All Work
              </Link>
            </div>
          </div>
        </div>

        <p className="apple-wh-bio">{SKELETON_CONTENT.author.shortBio}</p>

        <div className="apple-wh-hourly">
          {STACK_FORECAST.map((item) => (
            <div key={item.name} className="apple-wh-slot">
              <span>{item.name}</span>
              <small>{item.role}</small>
              <strong>{item.score}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SegmentedPicker + DetailedTableView + 8-App Launchpad */}
      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          zRadius: 38,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.12,
          floating: true,
        })}
        className="apple-glass apple-apps-panel"
        aria-label="Applications Launchpad"
      >
        <div className="apple-widget-top">
          <span className="apple-kicker">APPLICATIONS</span>
          <span className="apple-meta-text">Tap to open</span>
        </div>

        <div className="apple-app-grid">
          <Link href="/projects/hiroshi-os" className="apple-app-item">
            <div className="apple-squircle is-dark">
              <IconCpu size={26} stroke={1.75} />
            </div>
            <span>Hiroshi OS</span>
          </Link>
          <Link href="/projects/biscuit" className="apple-app-item">
            <div className="apple-squircle is-amber">
              <IconCode size={26} stroke={1.75} />
            </div>
            <span>Biscuit</span>
          </Link>
          <Link href="/projects/quorumkv" className="apple-app-item">
            <div className="apple-squircle is-indigo">
              <IconGitBranch size={26} stroke={1.75} />
            </div>
            <span>QuorumKV</span>
          </Link>
          <Link href="/resume" className="apple-app-item">
            <div className="apple-squircle is-red">
              <IconFileText size={26} stroke={1.75} />
            </div>
            <span>Resume</span>
          </Link>
          <Link href="/projects" className="apple-app-item">
            <div className="apple-squircle is-blue">
              <IconFolder size={26} stroke={1.75} />
            </div>
            <span>Projects</span>
          </Link>
          <Link href="/oss" className="apple-app-item">
            <div className="apple-squircle is-green">
              <IconWorld size={26} stroke={1.75} />
            </div>
            <span>Open Source</span>
          </Link>
          <Link href="/journal" className="apple-app-item">
            <div className="apple-squircle is-yellow">
              <IconBook2 size={26} stroke={1.75} />
            </div>
            <span>Journal</span>
          </Link>
          <Link href="/blog" className="apple-app-item">
            <div className="apple-squircle is-teal">
              <IconBriefcase size={26} stroke={1.75} />
            </div>
            <span>Blog</span>
          </Link>
        </div>
      </section>

      <section
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 28,
          zRadius: 38,
          blurAmount: glassBlur,
          refraction: glassRefraction,
          chromAberration: 0.12,
          edgeHighlight: 0.24,
          specular: 0.22,
          fresnel: 1.15,
          brightness: -0.12,
          floating: true,
        })}
        className="apple-glass apple-table-panel"
        aria-label="Detailed Work and Experience"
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

      {/* 7. Floating Liquid Glass Dock */}
      <nav
        data-liquid-glass="true"
        data-config={JSON.stringify({
          cornerRadius: 34,
          zRadius: 34,
          blurAmount: glassBlur,
          refraction: Math.min(1.2, glassRefraction + 0.08),
          chromAberration: 0.14,
          edgeHighlight: 0.26,
          specular: 0.24,
          fresnel: 1.15,
          brightness: -0.1,
          floating: true,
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
                  {["#0a84ff", "#3a87fd", "#5e30eb", "#ff4015", "#76bb40", "#feb43f"].map(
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
