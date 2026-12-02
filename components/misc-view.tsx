"use client";

import { ArrowUpRight } from "@mojilibrary/react";
import data from "@/content/portfolio.json";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
import { ScrapbookDecor } from "@/components/scrapbook-decor";
import { useSkin } from "@/components/skin-provider";
import {
  StickerCoffee,
  StickerTerminalChip,
  StickerVinyl,
} from "@/components/rebus-stickers";

export function MiscView() {
  const { skin } = useSkin();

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

  if (skin.id === "bohemian") {
    return (
      <div className="boho-page-wrapper">
        <main id="main-content" className="boho-editorial-stack">
          <section className="boho-sub-hero">
            <div className="boho-sub-hero-inner">
              <div>
                <span className="boho-sun-kicker">TOOLS &amp; SOUND · PLAYLIST</span>
                <h1 className="boho-groovy-title">
                  Craft
                  <span className="boho-groovy-sub">&amp; Rhythm</span>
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

          <section className="boho-band is-forest">
            <div className="boho-band-stack">
              {data.skills.map((skill) => (
                <div key={skill.name} style={{ marginBottom: "18px" }}>
                  <span className="boho-band-kicker">{skill.name.toUpperCase()}</span>
                  <div className="boho-pill-wrap" style={{ marginTop: "8px" }}>
                    {skill.items.map((item) => (
                      <span key={item} className="boho-btn-outline">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="boho-band is-sand">
            <div className="boho-band-stack">
              <span className="boho-band-kicker is-dark">SUN SEEKER PLAYLIST</span>
              <div className="boho-playlist-grid">
                {data.tracks.map((track, index) => (
                  <a
                    key={track.title}
                    href={track.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="boho-track-tile"
                  >
                    <span className="boho-card-tag">
                      {String(index + 1).padStart(2, "0")} · {track.duration}
                    </span>
                    <strong className="boho-track-name">{track.title}</strong>
                    <span className="boho-track-artist">{track.artist}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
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
