"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight } from "@mojilibrary/react";
import { VisualMedia } from "@/components/visual-media";
import { useSkin } from "@/components/skin-provider";
import {
  APPLE_GLASS_CARD_CONFIG,
  AppleLiquidGlassStage,
  useAppleWallpaper,
} from "@/components/apple-liquid-glass";
import { ScrapbookDecor } from "@/components/scrapbook-decor";
import {
  StickerCascade,
  StickerChili,
  StickerPackageBox,
} from "@/components/rebus-stickers";
import type { Project } from "@/lib/projects";

export function ProjectReel({ projects }: { projects: Project[] }) {
  const { skin } = useSkin();
  const { wallpaper, wallpaperSrc } = useAppleWallpaper();
  const [projFilter, setProjFilter] = useState<"featured" | "systems" | "web" | "all">("featured");
  const viewport = useRef<HTMLElement>(null);
  const reel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (skin.id === "rebus" || skin.id === "scrapbook" || skin.id === "ios16") return;
    const element = viewport.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      const track = reel.current;
      if (
        !track ||
        event.ctrlKey ||
        !window.matchMedia("(min-width: 768px)").matches
      )
        return;
      const raw =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      const distance =
        raw *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerWidth
            : 1);
      if (!distance) return;
      event.preventDefault();
      track.scrollLeft += distance;
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [skin.id]);

  if (skin.id === "rebus") {
    return (
      <div className="rebus-page-wrapper">
        <main id="main-content" className="rebus-poster rebus-subpage">
          <header className="rebus-top-meta">
            <span>PROJECTS · {projects.length} SHIPPED</span>
            <span>RUST · GO · PYTHON · SYSTEMS</span>
          </header>

          <h1 className="rebus-sub-headline">
            Things I&apos;ve <StickerPackageBox />{" "}
            <span className="rebus-serif-word">built</span> &amp;{" "}
            <StickerCascade /> shipped <StickerChili />
          </h1>

          <div className="rebus-index-list">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                id={project.slug}
                href={`/projects/${project.slug}`}
                className="rebus-index-row"
              >
                <span className="rebus-row-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="rebus-row-main">
                  <div className="rebus-row-title-line">
                    <span className="rebus-row-title">{project.title}</span>
                    <span className="rebus-row-tag">
                      {project.technologies.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                  <p className="rebus-row-sub">{project.subtitle}</p>
                </div>
                <ArrowUpRight width={18} height={18} className="rebus-row-arrow" />
              </Link>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (skin.id === "scrapbook") {
    return (
      <div className="sb-page-wrapper">
        <main id="main-content" className="sb-board">
          <ScrapbookDecor variant="sub" />

          <header className="sb-top-strip">
            <span className="sb-manila-tag">PROJECTS · {projects.length} CLIPPINGS</span>
            <span className="sb-manila-tag is-tilted">PINBOARD ARCHIVE</span>
          </header>

          <h1 className="sb-sub-title">
            Projects &amp; <span className="sb-highlight">Lab Notes</span>
          </h1>

          <div className="sb-pinboard-grid">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                id={project.slug}
                href={`/projects/${project.slug}`}
                className={`sb-polaroid sb-pinboard-card${index % 2 === 0 ? " is-tilt-l" : " is-tilt-r"}`}
              >
                {index % 2 === 0 ? (
                  <img
                    src="/scrapbook/figma/tape-horizontal.webp"
                    alt=""
                    className="sb-sub-tape"
                    aria-hidden="true"
                  />
                ) : (
                  <img
                    src="/scrapbook/pushpin.png"
                    alt=""
                    className="sb-sub-pin"
                    aria-hidden="true"
                  />
                )}
                <div className="sb-polaroid-frame is-media">
                  <VisualMedia
                    src={project.image.src}
                    alt={project.image.alt}
                    label="snapshot to come"
                    sizes="(max-width: 767px) 92vw, 40vw"
                  />
                </div>
                <div className="sb-polaroid-caption">
                  <strong>{project.title}</strong>
                  <span>{project.technologies.slice(0, 3).join(" · ")}</span>
                </div>
                <p className="sb-polaroid-note">{project.subtitle}</p>
              </Link>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (skin.id === "ios16") {
    const filteredProjects =
      projFilter === "featured"
        ? projects.slice(0, 8)
        : projFilter === "systems"
          ? projects.filter((p) =>
              p.technologies.some((t) =>
                /rust|c\+\+|go|c\b|ebpf|linux|os|raft/i.test(t),
              ),
            )
          : projFilter === "web"
            ? projects.filter((p) =>
                p.technologies.some((t) =>
                  /react|next|typescript|python|ai|pytorch/i.test(t),
                ),
              )
            : projects;

    return (
      <AppleLiquidGlassStage
        as="main"
        id="main-content"
        className="apple-sub-stage is-projects-stage"
        refractionTrigger={`${wallpaper}-${projFilter}`}
      >
        <img src={wallpaperSrc} alt="" className="apple-wallpaper-bg" />
        <div className="apple-ambient-scrim" aria-hidden="true" />

        <header className="ios-large-header apple-sub-header">
          <span className="ios-section-eyebrow">
            APP STORE · {projects.length} PROJECTS
          </span>
          <h1 className="ios-large-title">Projects</h1>
        </header>

        <section
          data-liquid-glass="true"
          data-config={APPLE_GLASS_CARD_CONFIG}
          className="apple-glass apple-sub-card"
        >
          <div className="apple-segmented apple-proj-seg" role="tablist">
            {(
              [
                { id: "featured", label: "Featured (8)" },
                { id: "systems", label: "Systems & OS" },
                { id: "web", label: "Web & AI" },
                { id: "all", label: `All (${projects.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={projFilter === tab.id}
                className={`apple-seg-btn${projFilter === tab.id ? " is-active" : ""}`}
                onClick={() => setProjFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="apple-proj-grid">
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                id={project.slug}
                href={`/projects/${project.slug}`}
                className="ios-table-row apple-proj-item"
              >
                <div className="ios-app-thumb">
                  <VisualMedia
                    src={project.image.src}
                    alt={project.image.alt}
                    label={project.title.slice(0, 2).toUpperCase()}
                    sizes="56px"
                  />
                </div>
                <div className="ios-row-content">
                  <span className="ios-row-title">{project.title}</span>
                  <span className="ios-row-desc">
                    {project.subtitle} · {project.technologies.slice(0, 3).join(" / ")}
                  </span>
                </div>
                <ChevronRight width={16} height={16} className="ios-row-chevron" />
              </Link>
            ))}
          </div>
        </section>
      </AppleLiquidGlassStage>
    );
  }

  return (
    <main
      ref={viewport}
      id="main-content"
      className="projects-view"
      aria-label="Projects"
    >
      <h1 className="sr-only">Projects</h1>
      <div
        ref={reel}
        className="project-reel"
        aria-label="Project collection"
        onKeyDown={(event) => {
          if (
            !reel.current ||
            !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key) ||
            !window.matchMedia("(min-width: 768px)").matches
          )
            return;
          event.preventDefault();
          const links = Array.from(
            reel.current.querySelectorAll<HTMLAnchorElement>(".project-tile"),
          );
          const current = links.indexOf(
            document.activeElement as HTMLAnchorElement,
          );
          const target =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? links.length - 1
                : Math.min(
                    links.length - 1,
                    Math.max(
                      0,
                      current + (event.key === "ArrowRight" ? 1 : -1),
                    ),
                  );
          links[target]?.focus({ preventScroll: true });
          links[target]?.scrollIntoView({
            block: "nearest",
            inline: "center",
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          });
        }}
      >
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            id={project.slug}
            className="project-tile"
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title}`}
          >
            <div className="project-tile-image">
              <VisualMedia
                src={project.image.src}
                alt={project.image.alt}
                label="project image to come"
                sizes="(max-width: 767px) 92vw, 75vw"
              />
              <span className="project-image-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="project-view-label inline-flex items-center gap-1" aria-hidden="true">
                <span>view project</span>
                <ArrowUpRight width={13} height={13} />
              </span>
            </div>
            <div className="project-tile-caption">
              <h2>{project.title}</h2>
              <span>
                {project.image.period ??
                  project.technologies.slice(0, 2).join(" / ")}
              </span>
            </div>
            <p className="project-tile-description">{project.subtitle}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
