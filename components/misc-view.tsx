"use client";

import { ArrowUpRight, ChevronRight } from "@mojilibrary/react";
import data from "@/content/portfolio.json";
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
  StickerCoffee,
  StickerTerminalChip,
  StickerVinyl,
} from "@/components/rebus-stickers";

export function MiscView() {
  const { skin } = useSkin();
  const { wallpaper, wallpaperSrc } = useAppleWallpaper();

  if (skin.id === "rebus") {
    return (
      <div className="rebus-page-wrapper">
        <main id="main-content" className="rebus-poster rebus-subpage">
          <header className="rebus-top-meta">
            <span>MISC · STACK &amp; SOUND</span>
            <span>TOOLS · PLAYLIST</span>
          </header>

          <h1 className="rebus-sub-headline">
            Tools <StickerTerminalChip /> I reach for &amp;{" "}
            <StickerVinyl />{" "}
            <span className="rebus-serif-word">tracks</span> on repeat{" "}
            <StickerCoffee />
          </h1>

          <div className="rebus-section-head">TOOLS &amp; LANGUAGES</div>
          <div className="rebus-resume-sections">
            {data.skills.map((skill) => (
              <div key={skill.name} className="rebus-resume-block">
                <h2 className="rebus-resume-heading">{skill.name}</h2>
                <div className="rebus-inline-pills">
                  {skill.items.map((item) => (
                    <span key={item} className="rebus-pill-action">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rebus-section-head">PLAYLIST</div>
          <div className="rebus-index-list">
            {data.tracks.map((track, index) => (
              <a
                key={track.title}
                href={track.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rebus-index-row"
              >
                <span className="rebus-row-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="rebus-row-main">
                  <div className="rebus-row-title-line">
                    <span className="rebus-row-title">{track.title}</span>
                    <span className="rebus-row-tag">{track.duration}</span>
                  </div>
                  <p className="rebus-row-sub">{track.artist}</p>
                </div>
                <ArrowUpRight width={18} height={18} className="rebus-row-arrow" />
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
            <span className="sb-manila-tag">MISC · STACK &amp; MIXTAPE</span>
            <span className="sb-manila-tag is-tilted">LINER NOTES</span>
          </header>

          <h1 className="sb-sub-title">
            Tools &amp; <span className="sb-highlight">Mixtape</span>
          </h1>

          <div className="sb-resume-stack">
            {data.skills.map((skill, idx) => (
              <div
                key={skill.name}
                className={`sb-notebook-sheet sb-resume-sheet${idx % 2 === 0 ? " is-tilt-l" : " is-tilt-r is-ruled-card"}`}
              >
                {idx % 2 === 0 ? (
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
                <div className="sb-notebook-content">
                  <h2 className="sb-resume-heading">{skill.name}</h2>
                  <div className="sb-scrap-links">
                    {skill.items.map((item) => (
                      <span key={item} className="sb-scrap-btn">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="sb-section-label">MIXTAPE TRACKS</div>
          <div className="sb-pinboard-grid">
            {data.tracks.map((track, index) => (
              <a
                key={track.title}
                href={track.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`sb-newsprint-clip${index % 2 === 1 ? " is-tilt-r" : " is-tilt-l"}`}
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
                <div className="sb-clip-header">
                  <span>TRACK {String(index + 1).padStart(2, "0")}</span>
                  <span>{track.duration}</span>
                </div>
                <h2 className="sb-clip-title">{track.title}</h2>
                <p className="sb-clip-meta">{track.artist}</p>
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
        className="apple-sub-stage is-misc-stage"
        refractionTrigger={wallpaper}
      >
        <img src={wallpaperSrc} alt="" className="apple-wallpaper-bg" />
        <div className="apple-ambient-scrim" aria-hidden="true" />

        <header className="ios-large-header apple-sub-header">
          <span className="ios-section-eyebrow">SETTINGS &amp; MUSIC</span>
          <h1 className="ios-large-title">Misc</h1>
        </header>

        <section
          data-liquid-glass="true"
          data-config={APPLE_GLASS_CARD_CONFIG}
          className="apple-glass apple-sub-card"
        >
          <div className="apple-inner-scroll">
            {data.skills.map((skill) => (
              <div key={skill.name}>
                <div className="ios-section-label">
                  {skill.name.toUpperCase()}
                </div>
                <div className="ios-grouped-chips">
                  {skill.items.map((item) => (
                    <span key={item} className="ios-skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          data-liquid-glass="true"
          data-config={APPLE_GLASS_CARD_CONFIG}
          className="apple-glass apple-sub-card"
        >
          <div className="ios-section-label">PLAYLIST</div>
          <div className="apple-dt-list">
            {data.tracks.slice(0, 6).map((track, index) => (
              <a
                key={track.title}
                href={track.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-table-row"
              >
                <div className="ios-track-num">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="ios-row-content">
                  <span className="ios-row-title">{track.title}</span>
                  <span className="ios-row-desc">
                    {track.artist} · {track.duration}
                  </span>
                </div>
                <ChevronRight width={16} height={16} className="ios-row-chevron" />
              </a>
            ))}
          </div>
        </section>
      </AppleLiquidGlassStage>
    );
  }

  return (
    <main id="main-content" className="reading-page">
      <PageHeading title="Misc" />
      <section className="content-section" data-koi-avoid>
        <h2 className="section-label">tools</h2>
        <div className="skills-list">
          {data.skills.map((skill) => (
            <details key={skill.name}>
              <summary>{skill.name.toLowerCase()}</summary>
              <ul className="plain-list">
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
      <section className="content-section" data-koi-avoid>
        <h2 className="section-label">playlist</h2>
        <div className="track-list">
          {data.tracks.slice(0, 6).map((track, index) => (
            <Track key={track.title} track={track} index={index} />
          ))}
          <details className="more-tracks">
            <summary>{data.tracks.length - 6} more</summary>
            {data.tracks.slice(6).map((track, index) => (
              <Track key={track.title} track={track} index={index + 6} />
            ))}
          </details>
        </div>
      </section>
      <PageFooter />
    </main>
  );
}

function Track({
  track,
  index,
}: {
  track: (typeof data.tracks)[number];
  index: number;
}) {
  return (
    <a
      className="track-row"
      href={track.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="row-index">{String(index + 1).padStart(2, "0")}</span>
      <span>
        <strong>{track.title}</strong>
        <span className="track-artist">{track.artist}</span>
      </span>
      <span className="track-duration inline-flex items-center gap-1">
        <span>{track.duration}</span>
        <ArrowUpRight width={12} height={12} aria-hidden="true" />
      </span>
    </a>
  );
}
