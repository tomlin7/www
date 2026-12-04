"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronRight, Code, Cpu, GitBranch } from "@mojilibrary/react";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
import { ScrapbookDecor } from "@/components/scrapbook-decor";
import { useSkin } from "@/components/skin-provider";
import {
  APPLE_GLASS_CARD_CONFIG,
  AppleLiquidGlassStage,
  useAppleWallpaper,
} from "@/components/apple-liquid-glass";
import {
  StickerOvalStamp,
  StickerPackageBox,
  StickerQuorum,
  StickerTerminalChip,
} from "@/components/rebus-stickers";
import { projects } from "@/lib/projects";

const contributions = [
  {
    name: "Zulip",
    href: "https://github.com/search?q=author%3Atomlin7+org%3Azulip+type%3Apr&type=pullrequests",
  },
  {
    name: "prometheus-operator",
    href: "https://github.com/search?q=author%3Atomlin7+repo%3Aprometheus-operator%2Fprometheus-operator+type%3Apr&type=pullrequests",
  },
  {
    name: "KubeVirt",
    href: "https://github.com/search?q=author%3Atomlin7+org%3Akubevirt+type%3Apr&type=pullrequests",
  },
];

const SYSTEMS_SLUGS = [
  "hiroshi-os",
  "hookrelay",
  "quorumkv",
  "lsmstore",
  "toollearn",
  "toolrecover",
  "kernelbench",
];

export function OssView() {
  const { skin } = useSkin();
  const { wallpaper, wallpaperSrc } = useAppleWallpaper();
  const systemsProjects = projects.filter((project) =>
    SYSTEMS_SLUGS.includes(project.slug),
  );

  if (skin.id === "rebus") {
    return (
      <div className="rebus-page-wrapper">
        <main id="main-content" className="rebus-poster rebus-subpage">
          <header className="rebus-top-meta">
            <span>OPEN SOURCE · @TOMLIN7</span>
            <span>4,766+ CONTRIBUTIONS</span>
          </header>

          <h1 className="rebus-sub-headline">
            Open <StickerOvalStamp top="OSS" bottom="MAINTAINED" color="#16a34a" />{" "}
            <span className="rebus-serif-word">source</span> &amp;{" "}
            <StickerTerminalChip /> systems <StickerQuorum />
          </h1>

          <p className="rebus-lead-copy">
            Maintaining{" "}
            <a
              href="https://github.com/tomlin7/biscuit"
              target="_blank"
              rel="noopener noreferrer"
              className="rebus-serif-word"
            >
              biscuit
            </a>{" "}
            <span className="rebus-sticker rebus-picto-code" aria-hidden="true">
              <Code width={20} height={20} />
            </span>{" "}
            (<code>pip install biscuit-editor</code>) &amp;{" "}
            <a
              href="https://github.com/tomlin7/cupcake"
              target="_blank"
              rel="noopener noreferrer"
              className="rebus-serif-word"
            >
              cupcake
            </a>{" "}
            <StickerPackageBox /> (<code>pip install cupcake-editor</code>).
          </p>

          <div className="rebus-section-head">SYSTEMS &amp; TOOLS</div>
          <div className="rebus-index-list">
            {systemsProjects.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="rebus-index-row"
              >
                <span className="rebus-row-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="rebus-row-main">
                  <div className="rebus-row-title-line">
                    <span className="rebus-row-title">{project.title}</span>
                    <span className="rebus-row-tag">
                      {project.technologies.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                </div>
                <ArrowUpRight width={18} height={18} className="rebus-row-arrow" />
              </Link>
            ))}
          </div>

          <div className="rebus-section-head">UPSTREAM PRS</div>
          <div className="rebus-inline-pills">
            {contributions.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rebus-pill-action"
              >
                <GitBranch width={14} height={14} />
                <span>{item.name}</span>
                <ArrowUpRight width={13} height={13} />
              </a>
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
            <span className="sb-manila-tag">OPEN SOURCE · @TOMLIN7</span>
            <span className="sb-manila-tag is-tilted">4,766+ COMMITS</span>
          </header>

          <h1 className="sb-sub-title">
            Open Source &amp; <span className="sb-highlight">Clippings</span>
          </h1>

          <div className="sb-pinboard-grid">
            <a
              href="https://github.com/tomlin7/biscuit"
              target="_blank"
              rel="noopener noreferrer"
              className="sb-newsprint-clip is-tilt-l"
            >
              <img
                src="/scrapbook/figma/tape-horizontal.webp"
                alt=""
                className="sb-sub-tape"
                aria-hidden="true"
              />
              <div className="sb-clip-header">
                <Code width={14} height={14} />
                <span>MAINTAINING · PYTHON</span>
              </div>
              <h2 className="sb-clip-title">biscuit</h2>
              <p className="sb-clip-meta">
                Native code editor with AI agents · pip install biscuit-editor
              </p>
            </a>

            <a
              href="https://github.com/tomlin7/cupcake"
              target="_blank"
              rel="noopener noreferrer"
              className="sb-newsprint-clip is-tilt-r is-ruled-card"
            >
              <img
                src="/scrapbook/pushpin.png"
                alt=""
                className="sb-sub-pin"
                aria-hidden="true"
              />
              <div className="sb-clip-header">
                <Code width={14} height={14} />
                <span>MAINTAINING · TKINTER</span>
              </div>
              <h2 className="sb-clip-title">cupcake</h2>
              <p className="sb-clip-meta">
                Embeddable code editor · pip install cupcake-editor
              </p>
            </a>
          </div>

          <div className="sb-section-label">SYSTEMS &amp; TOOLS</div>
          <div className="sb-scrap-links">
            {systemsProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="sb-scrap-btn"
              >
                <span>{project.title}</span>
                <ArrowUpRight width={13} height={13} />
              </Link>
            ))}
          </div>

          <div className="sb-section-label">UPSTREAM PRS</div>
          <div className="sb-scrap-links">
            {contributions.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-scrap-btn is-yellow"
              >
                <GitBranch width={13} height={13} />
                <span>{item.name}</span>
                <ArrowUpRight width={13} height={13} />
              </a>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (skin.id === "ios16") {
    return (
      <AppleLiquidGlassStage
        as="main"
        id="main-content"
        className="apple-sub-stage is-2col-stage"
        refractionTrigger={wallpaper}
      >
        <img src={wallpaperSrc} alt="" className="apple-wallpaper-bg" />
        <div className="apple-ambient-scrim" aria-hidden="true" />

        <header className="ios-large-header apple-sub-header">
          <span className="ios-section-eyebrow">@TOMLIN7 · 4,766+ COMMITS</span>
          <h1 className="ios-large-title">Open Source</h1>
        </header>

        <section
          data-liquid-glass="true"
          data-config={APPLE_GLASS_CARD_CONFIG}
          className="apple-glass apple-sub-card"
        >
          <div className="ios-section-label">MAINTAINING</div>
          <div className="apple-dt-list">
            <a
              href="https://github.com/tomlin7/biscuit"
              target="_blank"
              rel="noopener noreferrer"
              className="ios-table-row"
            >
              <div className="ios-row-icon is-amber">
                <Code width={15} height={15} />
              </div>
              <div className="ios-row-content">
                <span className="ios-row-title">biscuit</span>
                <span className="ios-row-desc">
                  Native code editor with AI agents · pip install biscuit-editor
                </span>
              </div>
              <ChevronRight width={16} height={16} className="ios-row-chevron" />
            </a>
            <a
              href="https://github.com/tomlin7/cupcake"
              target="_blank"
              rel="noopener noreferrer"
              className="ios-table-row"
            >
              <div className="ios-row-icon is-indigo">
                <Code width={15} height={15} />
              </div>
              <div className="ios-row-content">
                <span className="ios-row-title">cupcake</span>
                <span className="ios-row-desc">
                  Embeddable code editor · pip install cupcake-editor
                </span>
              </div>
              <ChevronRight width={16} height={16} className="ios-row-chevron" />
            </a>
          </div>

          <div className="ios-section-label">UPSTREAM PULL REQUESTS</div>
          <div className="apple-dt-list">
            {contributions.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-table-row"
              >
                <div className="ios-row-icon is-green">
                  <GitBranch width={15} height={15} />
                </div>
                <div className="ios-row-content">
                  <span className="ios-row-title">{item.name}</span>
                  <span className="ios-row-desc">Upstream pull requests</span>
                </div>
                <ChevronRight width={16} height={16} className="ios-row-chevron" />
              </a>
            ))}
          </div>
        </section>

        <section
          data-liquid-glass="true"
          data-config={APPLE_GLASS_CARD_CONFIG}
          className="apple-glass apple-sub-card"
        >
          <div className="ios-section-label">SYSTEMS &amp; TOOLS</div>
          <div className="apple-dt-list">
            {systemsProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="ios-table-row"
              >
                <div className="ios-row-icon is-blue">
                  <Cpu width={15} height={15} />
                </div>
                <div className="ios-row-content">
                  <span className="ios-row-title">{project.title}</span>
                  <span className="ios-row-desc">
                    {project.technologies.slice(0, 3).join(" · ")}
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
    <main id="main-content" className="reading-page">
      <PageHeading title="Open source" />
      <section className="content-section" data-koi-avoid>
        <h2 className="section-label">maintaining</h2>
        <article className="open-project">
          <div className="row-heading">
            <h3>
              <a
                href="https://github.com/tomlin7/biscuit"
                target="_blank"
                rel="noopener noreferrer"
              >
                biscuit{" "}
                <ArrowUpRight
                  width={14}
                  height={14}
                  className="inline-block external-arrow"
                  aria-hidden="true"
                />
              </a>
            </h3>
            <span className="row-category">python / tree-sitter</span>
          </div>
          <p className="row-description">Native code editor with AI agents.</p>
          <a
            className="install-command inline-flex items-center gap-1"
            href="https://pypi.org/project/biscuit-editor/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">$ </span>pip install biscuit-editor{" "}
            <ArrowUpRight width={12} height={12} aria-hidden="true" />
          </a>
        </article>
        <article className="open-project">
          <div className="row-heading">
            <h3>
              <a
                href="https://github.com/tomlin7/cupcake"
                target="_blank"
                rel="noopener noreferrer"
              >
                cupcake{" "}
                <ArrowUpRight
                  width={14}
                  height={14}
                  className="inline-block external-arrow"
                  aria-hidden="true"
                />
              </a>
            </h3>
            <span className="row-category">python / tkinter</span>
          </div>
          <p className="row-description">Embeddable code editor for Tkinter.</p>
          <a
            className="install-command inline-flex items-center gap-1"
            href="https://pypi.org/project/cupcake-editor/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">$ </span>pip install cupcake-editor{" "}
            <ArrowUpRight width={12} height={12} aria-hidden="true" />
          </a>
        </article>
      </section>
      <section className="content-section">
        <h2 className="section-label">systems &amp; tools</h2>
        <div className="contribution-list">
          {systemsProjects.map((project) => (
            <Link
              className="contribution-row"
              key={project.slug}
              href={`/projects/${project.slug}`}
            >
              <span>
                <strong>{project.title}</strong>
              </span>
              <ArrowUpRight
                width={14}
                height={14}
                className="external-arrow"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
        <p className="margin-note">
          <Link
            className="text-link inline-flex items-center gap-1"
            href="/projects"
          >
            <span>all projects</span>
            <ArrowUpRight width={13} height={13} aria-hidden="true" />
          </Link>
        </p>
      </section>
      <section className="content-section">
        <h2 className="section-label">contributions</h2>
        <div className="contribution-list">
          {contributions.map((item) => (
            <a
              className="contribution-row"
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <strong>{item.name}</strong>
              </span>
              <ArrowUpRight
                width={14}
                height={14}
                className="external-arrow"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>
      <PageFooter />
    </main>
  );
}
