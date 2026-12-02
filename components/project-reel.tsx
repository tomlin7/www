"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "@mojilibrary/react";
import { VisualMedia } from "@/components/visual-media";
import { useSkin } from "@/components/skin-provider";
import { ScrapbookDecor } from "@/components/scrapbook-decor";
import {
  StickerCascade,
  StickerChili,
  StickerPackageBox,
} from "@/components/rebus-stickers";
import type { Project } from "@/lib/projects";

export function ProjectReel({ projects }: { projects: Project[] }) {
  const { skin } = useSkin();
  const viewport = useRef<HTMLElement>(null);
  const reel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (skin.id === "rebus" || skin.id === "scrapbook" || skin.id === "bohemian") return;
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

  if (skin.id === "bohemian") {
    return (
      <div className="boho-page-wrapper">
        <main id="main-content" className="boho-editorial-stack">
          <section className="boho-sub-hero">
            <div className="boho-sub-hero-inner">
              <div>
                <span className="boho-sun-kicker">LA BOTANIQUE · {projects.length} WORKS</span>
                <h1 className="boho-groovy-title">
                  Crafted
                  <span className="boho-groovy-sub">Systems &amp; Tools</span>
                </h1>
              </div>
              <img
                src="/boho/horizon-sun.webp"
                alt=""
                className="boho-sub-hero-art"
                aria-hidden="true"
              />
            </div>
          </section>

          {projects.map((project, index) => {
            const bandTone =
              index % 3 === 0
                ? "is-forest"
                : index % 3 === 1
                  ? "is-sand"
                  : "is-sage";
            return (
              <section key={project.slug} id={project.slug} className={`boho-band ${bandTone}`}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={`boho-band-inner boho-band-link${index % 2 === 1 ? " is-reversed" : ""}`}
                >
                  <div className="boho-flow-media-arch">
                    <VisualMedia
                      src={project.image.src}
                      alt={project.image.alt}
                      label="print in progress"
                      sizes="(max-width: 767px) 92vw, 40vw"
                    />
                  </div>
                  <div className="boho-band-copy">
                    <span className="boho-band-kicker">
                      {String(index + 1).padStart(2, "0")} ·{" "}
                      {project.technologies.slice(0, 3).join(" · ")}
                    </span>
                    <h2 className="boho-band-title">{project.title}</h2>
                    <p className="boho-band-desc">{project.subtitle}</p>
                    <span className="boho-btn-gold">
                      <span>Explore project</span>
                      <ArrowUpRight width={15} height={15} />
                    </span>
                  </div>
                </Link>
              </section>
            );
          })}
        </main>
      </div>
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
