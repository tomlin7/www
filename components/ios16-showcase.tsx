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

const SWATCH_COLORS = [
  "#007aff",
  "#af52de",
  "#ff2d55",
  "#5856d6",
  "#ff9500",
  "#ff3b30",
  "#34c759",
];

type WidgetTab = "featured" | "experience" | "stack";

export function Ios16Showcase() {
  const [islandOpen, setIslandOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<WidgetTab>("featured");
  const [accentColor, setAccentColor] = useState("#007aff");

  return (
    <div className="ios-home-backdrop">
      <main id="main-content" className="ios-springboard">
        {/* Top iOS 16 Status Bar & Interactive Dynamic Island */}
        <header className="ios-status-bar">
          <span className="ios-time">9:41</span>

          <button
            type="button"
            className={`ios-dynamic-island${islandOpen ? " is-expanded" : ""}`}
            onClick={() => setIslandOpen((prev) => !prev)}
            aria-expanded={islandOpen}
            aria-label="Toggle Dynamic Island status"
          >
            {!islandOpen ? (
              <div className="ios-island-idle">
                <span className="ios-truedepth" />
                <span className="ios-facetime" />
              </div>
            ) : (
              <div className="ios-island-live">
                <span
                  className="ios-island-dot"
                  style={{ backgroundColor: accentColor }}
                />
                <div className="ios-island-text">
                  <strong>Valura.Ai · CTO&apos;s Office</strong>
                  <span>Building AI Gateway &amp; Hiroshi OS</span>
                </div>
              </div>
            )}
          </button>

          <img
            src="/ios16/signal-wifi-battery.svg"
            alt="Signal, Wi-Fi, and battery"
            className="ios-status-icons"
          />
        </header>

        {/* SpringBoard Grid: Widgets + Squircle App Icons */}
        <section className="ios-board-grid" aria-label="iOS Home Screen">
          {/* Widget 1 (2x2): Identity & Bio Widget */}
          <Link href="/resume" className="ios-widget ios-widget-bio">
            <div className="ios-widget-top">
              <span
                className="ios-badge-pill"
                style={{ backgroundColor: accentColor }}
              >
                CSE &apos;27
              </span>
              <span className="ios-widget-loc">Bengaluru / Ranchi</span>
            </div>
            <h1 className="ios-bio-name">{SKELETON_CONTENT.author.name}</h1>
            <p className="ios-bio-role">
              Systems &amp; Software Engineer · @tomlin7
            </p>
            <p className="ios-bio-desc">
              {SKELETON_CONTENT.author.shortBio}
            </p>
          </Link>

          {/* 4 Squircle App Icons (Right of Bio Widget) */}
          <div className="ios-app-cluster">
            <Link href="/projects/hiroshi-os" className="ios-app-tile">
              <div className="ios-squircle is-dark">
                <Cpu width={26} height={26} />
              </div>
              <span className="ios-app-label">Hiroshi OS</span>
            </Link>

            <Link href="/projects/biscuit" className="ios-app-tile">
              <div className="ios-squircle is-amber">
                <Code width={26} height={26} />
              </div>
              <span className="ios-app-label">Biscuit</span>
            </Link>

            <Link href="/projects" className="ios-app-tile">
              <div className="ios-squircle is-indigo">
                <GitBranch width={26} height={26} />
              </div>
              <span className="ios-app-label">quorumkv</span>
            </Link>

            <Link href="/resume" className="ios-app-tile">
              <div className="ios-squircle is-red">
                <FileText width={26} height={26} />
              </div>
              <span className="ios-app-label">Resume</span>
            </Link>
          </div>

          {/* 4 Squircle App Icons (Left of Color/Stats Widget) */}
          <div className="ios-app-cluster">
            <Link href="/projects" className="ios-app-tile">
              <div className="ios-squircle is-blue">
                <Folder width={26} height={26} />
              </div>
              <span className="ios-app-label">Projects</span>
            </Link>

            <Link href="/oss" className="ios-app-tile">
              <div className="ios-squircle is-green">
                <Globe width={26} height={26} />
              </div>
              <span className="ios-app-label">Open Source</span>
            </Link>

            <Link href="/journal" className="ios-app-tile">
              <div className="ios-squircle is-yellow">
                <BookOpen2 width={26} height={26} />
              </div>
              <span className="ios-app-label">Journal</span>
            </Link>

            <Link href="/blog" className="ios-app-tile">
              <div className="ios-squircle is-teal">
                <Briefcase width={26} height={26} />
              </div>
              <span className="ios-app-label">Blog</span>
            </Link>
          </div>

          {/* Widget 2 (2x2): Color Swatches & Telemetry Widget (from Figma ColorPicker) */}
          <div className="ios-widget ios-widget-swatches">
            <div className="ios-swatch-header">
              <img src="/ios16/eyedropper.svg" alt="" width={16} height={16} />
              <span>Accent &amp; Stats</span>
              <span className="ios-time-pill">9:41 AM</span>
            </div>

            <div className="ios-swatch-metric">
              <strong style={{ color: accentColor }}>4,766+</strong>
              <span>GitHub contributions · CGPA 8.44</span>
            </div>

            <div className="ios-swatch-row" role="group" aria-label="Accent color">
              {SWATCH_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`ios-swatch-dot${accentColor === color ? " is-selected" : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setAccentColor(color)}
                  aria-label={`Set accent ${color}`}
                />
              ))}
            </div>
          </div>

          {/* Widget 3 (Full Width): Interactive Segmented Control + DetailedTableView */}
          <div className="ios-widget ios-widget-wide">
            <div className="ios-segmented-bar" role="tablist">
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
                  className={`ios-segment-btn${activeTab === tab.id ? " is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "featured" && (
              <div className="ios-table-group">
                {SKELETON_CONTENT.featuredProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={project.href}
                    className="ios-table-row"
                  >
                    <div
                      className="ios-row-icon"
                      style={{ backgroundColor: accentColor }}
                    >
                      <img src="/ios16/bell.svg" alt="" width={14} height={14} />
                    </div>
                    <div className="ios-row-content">
                      <span className="ios-row-title">{project.title}</span>
                      <span className="ios-row-desc">
                        {project.subtitle} · {project.tech.join(" / ")}
                      </span>
                    </div>
                    <ChevronRight width={16} height={16} className="ios-row-chevron" />
                  </Link>
                ))}
              </div>
            )}

            {activeTab === "experience" && (
              <div className="ios-table-group">
                {[SKELETON_CONTENT.currentRole, ...SKELETON_CONTENT.previousRoles].map(
                  (role) => (
                    <Link
                      key={`${role.company}-${role.period}`}
                      href={role.href}
                      className="ios-table-row"
                    >
                      <div
                        className="ios-row-icon"
                        style={{ backgroundColor: accentColor }}
                      >
                        <Briefcase width={14} height={14} />
                      </div>
                      <div className="ios-row-content">
                        <span className="ios-row-title">
                          {role.company} — {role.role}
                        </span>
                        <span className="ios-row-desc">
                          {role.period} · {role.description}
                        </span>
                      </div>
                      <ChevronRight width={16} height={16} className="ios-row-chevron" />
                    </Link>
                  ),
                )}
              </div>
            )}

            {activeTab === "stack" && (
              <div className="ios-stack-pills">
                {[
                  ...SKELETON_CONTENT.skills.languages,
                  ...SKELETON_CONTENT.skills.systems,
                  ...SKELETON_CONTENT.skills.webAndDesktop,
                ].map((skill) => (
                  <span key={skill} className="ios-skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* iOS 16 Search Pill */}
        <div className="ios-search-wrap">
          <Link href="/projects" className="ios-search-pill">
            <img src="/ios16/search.svg" alt="" width={13} height={13} />
            <span>Search Projects</span>
          </Link>
        </div>

        {/* Frosted Glass Dock */}
        <nav className="ios-dock" aria-label="Quick dock">
          <a
            href="https://github.com/tomlin7"
            target="_blank"
            rel="noopener noreferrer"
            className="ios-dock-btn"
            aria-label="GitHub"
          >
            <div className="ios-squircle is-dark">
              <GitBranch width={24} height={24} />
            </div>
          </a>
          <Link href="/projects" className="ios-dock-btn" aria-label="Projects">
            <div className="ios-squircle is-blue">
              <Folder width={24} height={24} />
            </div>
          </Link>
          <Link href="/terminal" className="ios-dock-btn" aria-label="Terminal">
            <div className="ios-squircle is-green">
              <Terminal width={24} height={24} />
            </div>
          </Link>
          <a
            href="mailto:hello@tomlin7.com"
            className="ios-dock-btn"
            aria-label="Email"
          >
            <div className="ios-squircle is-indigo">
              <Mail width={24} height={24} />
            </div>
          </a>
        </nav>
      </main>
    </div>
  );
}
