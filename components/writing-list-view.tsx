"use client";

import Link from "next/link";
import { ArrowUpRight } from "@mojilibrary/react";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
import { ScrapbookDecor } from "@/components/scrapbook-decor";
import { useSkin } from "@/components/skin-provider";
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

  if (skin.id === "bohemian") {
    return (
      <div className="boho-page-wrapper">
        <main id="main-content" className="boho-editorial-stack">
          <section className="boho-sub-hero">
            <div className="boho-sub-hero-inner">
              <div>
                <span className="boho-sun-kicker">
                  {kind === "blog" ? "FIELD ESSAYS" : "DAILY LOG"} · {items.length} ENTRIES
                </span>
                <h1 className="boho-groovy-title">
                  {title}
                  <span className="boho-groovy-sub">Archive</span>
                </h1>
                {rssHref && (
                  <div className="boho-hero-actions" style={{ marginTop: "20px" }}>
                    <a href={rssHref} className="boho-btn-gold">
                      <span>RSS Feed</span>
                      <ArrowUpRight width={14} height={14} />
                    </a>
                  </div>
                )}
              </div>
              <img
                src="/boho/arches-botanical.webp"
                alt=""
                className="boho-sub-hero-art"
                aria-hidden="true"
              />
            </div>
          </section>

          {items.map((item, idx) => (
            <section
              key={item.slug}
              className={`boho-band ${idx % 3 === 0 ? "is-forest" : idx % 3 === 1 ? "is-sand" : "is-sage"}`}
            >
              <Link href={item.href} className="boho-band-stack boho-band-link">
                <span className="boho-band-kicker">
                  {String(idx + 1).padStart(2, "0")} · {item.formattedDate}
                </span>
                <h2 className="boho-band-title">{item.title}</h2>
                <p className="boho-band-desc">
                  {item.meta}
                  {item.description ? ` — ${item.description}` : ""}
                </p>
                <span className="boho-btn-gold">
                  <span>Read entry</span>
                  <ArrowUpRight width={14} height={14} />
                </span>
              </Link>
            </section>
          ))}
        </main>
      </div>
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
