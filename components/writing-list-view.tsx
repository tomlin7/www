"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen2, ChevronRight } from "@mojilibrary/react";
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
  StickerBarcode,
  StickerChili,
  StickerCoffee,
  StickerOvalStamp,
} from "@/components/rebus-stickers";

export interface WritingItem {
  slug: string;
  title: string;
  date: string;
  meta: string;
  description?: string;
  href: string;
  formattedDate: string;
}

export function WritingListView({
  kind,
  title,
  description,
  items,
  rssHref,
}: {
  kind: "blog" | "journal";
  title: string;
  description?: string;
  items: WritingItem[];
  rssHref?: string;
}) {
  const { skin } = useSkin();
  const { wallpaper, wallpaperSrc } = useAppleWallpaper();

  if (skin.id === "rebus") {
    return (
      <div className="rebus-page-wrapper">
        <main id="main-content" className="rebus-poster rebus-subpage">
          <header className="rebus-top-meta">
            <span>{kind === "blog" ? "ENGINEERING NOTES" : "DAILY LOGBOOK"}</span>
            <span>
              {items.length} {items.length === 1 ? "ENTRY" : "ENTRIES"}
            </span>
          </header>

          <h1 className="rebus-sub-headline">
            {kind === "blog" ? (
              <>
                Notes, <StickerCoffee />{" "}
                <span className="rebus-serif-word">essays</span> &amp;{" "}
                <StickerBarcode /> systems{" "}
                <StickerOvalStamp top="RSS" bottom="ARCHIVE" />
              </>
            ) : (
              <>
                Daily <StickerOvalStamp top="LOG" bottom="MARKDOWN" color="#e11d48" />{" "}
                <span className="rebus-serif-word">journal</span> &amp;{" "}
                <StickerChili /> quick notes
              </>
            )}
          </h1>

          <div className="rebus-index-list">
            {items.map((item, idx) => (
              <Link key={item.slug} href={item.href} className="rebus-index-row">
                <span className="rebus-row-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="rebus-row-main">
                  <div className="rebus-row-title-line">
                    <span className="rebus-row-title">{item.title}</span>
                    <span className="rebus-row-tag">{item.formattedDate}</span>
                  </div>
                  <p className="rebus-row-sub">
                    {item.meta}
                    {item.description ? ` — ${item.description}` : ""}
                  </p>
                </div>
                <ArrowUpRight width={18} height={18} className="rebus-row-arrow" />
              </Link>
            ))}
          </div>

          {rssHref && (
            <div className="rebus-bottom-bar">
              <a href={rssHref} className="rebus-pill-action">
                <span>RSS Feed</span>
                <ArrowUpRight width={14} height={14} />
              </a>
            </div>
          )}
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
            <span className="sb-manila-tag">
              {kind === "blog" ? "ENGINEERING NOTES" : "DAILY LOGBOOK"}
            </span>
            <span className="sb-manila-tag is-tilted">
              {items.length} {items.length === 1 ? "CLIPPING" : "CLIPPINGS"}
            </span>
          </header>

          <h1 className="sb-sub-title">
            <span className="sb-highlight">{title}</span> &amp; Clippings
          </h1>

          <div className="sb-pinboard-grid">
            {items.map((item, idx) => (
              <Link
                key={item.slug}
                href={item.href}
                className={`sb-newsprint-clip${idx % 2 === 1 ? " is-tilt-r is-ruled-card" : " is-tilt-l"}`}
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
                <div className="sb-clip-header">
                  <span>{item.formattedDate}</span>
                </div>
                <h2 className="sb-clip-title">{item.title}</h2>
                <p className="sb-clip-meta">
                  {item.meta}
                  {item.description ? ` — ${item.description}` : ""}
                </p>
              </Link>
            ))}
          </div>

          {rssHref && (
            <div className="sb-scrap-links">
              <a href={rssHref} className="sb-scrap-btn is-yellow">
                <span>RSS Feed</span>
                <ArrowUpRight width={14} height={14} />
              </a>
            </div>
          )}
        </main>
      </div>
    );
  }

  if (skin.id === "ios16") {
    return (
      <AppleLiquidGlassStage
        as="main"
        id="main-content"
        className="apple-sub-stage"
        refractionTrigger={wallpaper}
      >
        <img src={wallpaperSrc} alt="" className="apple-wallpaper-bg" />
        <div className="apple-ambient-scrim" aria-hidden="true" />

        <header className="ios-large-header apple-sub-header">
          <span className="ios-section-eyebrow">
            {kind === "blog" ? "NOTES" : "LOGBOOK"} · {items.length} ENTRIES
          </span>
          <h1 className="ios-large-title">{title}</h1>
        </header>

        <section
          data-liquid-glass="true"
          data-config={APPLE_GLASS_CARD_CONFIG}
          className="apple-glass apple-sub-card"
        >
          <div className="ios-section-label">RECENT</div>
          <div className="apple-dt-list">
            {items.map((item) => (
              <Link key={item.slug} href={item.href} className="ios-table-row">
                <div className="ios-row-icon is-yellow">
                  <BookOpen2 width={15} height={15} />
                </div>
                <div className="ios-row-content">
                  <span className="ios-row-title">{item.title}</span>
                  <span className="ios-row-desc">
                    {item.formattedDate} · {item.meta}
                    {item.description ? ` — ${item.description}` : ""}
                  </span>
                </div>
                <ChevronRight width={16} height={16} className="ios-row-chevron" />
              </Link>
            ))}
          </div>

          {rssHref && (
            <div style={{ padding: "14px 16px 4px" }}>
              <a href={rssHref} className="ios-pill-cta is-blue">
                <span>Subscribe RSS</span>
                <ArrowUpRight width={13} height={13} />
              </a>
            </div>
          )}
        </section>
      </AppleLiquidGlassStage>
    );
  }

  return (
    <main id="main-content" className="reading-page">
      <PageHeading title={title} description={description}>
        {rssHref ? (
          <a
            href={rssHref}
            className="small-link inline-flex items-center gap-1"
          >
            <span>rss</span>
            <ArrowUpRight width={13} height={13} aria-hidden="true" />
          </a>
        ) : (
          <span className="small-link" style={{ opacity: 0.6 }}>
            {items.length} {items.length === 1 ? "entry" : "entries"}
          </span>
        )}
      </PageHeading>
      <div className="writing-list">
        {items.map((item) => (
          <article className="writing-row" key={item.slug} data-koi-avoid>
            <time dateTime={item.date}>{item.formattedDate}</time>
            <div>
              <Link className="writing-title" href={item.href}>
                <h2>{item.title}</h2>
                <ArrowUpRight width={15} height={15} aria-hidden="true" />
              </Link>
              <p className="tech-stack">{item.meta}</p>
              {item.description && (
                <p
                  className="project-description"
                  style={{
                    marginTop: "0.35rem",
                    fontSize: "0.88rem",
                    opacity: 0.8,
                  }}
                >
                  {item.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      <PageFooter />
    </main>
  );
}
