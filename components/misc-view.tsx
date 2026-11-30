"use client";

import { ArrowUpRight } from "@mojilibrary/react";
import data from "@/content/portfolio.json";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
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
