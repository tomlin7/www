"use client";

import { ArrowDown, ArrowUpRight } from "@mojilibrary/react";
import data from "@/lib/portfolio";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
import { BohemianBackdrop } from "@/components/boho-decor";
import { ScrapbookDecor } from "@/components/scrapbook-decor";
import { useSkin } from "@/components/skin-provider";
import {
  StickerBarcode,
  StickerCoffee,
  StickerOvalStamp,
  StickerTicket,
} from "@/components/rebus-stickers";

export function ResumeView() {
  const { skin } = useSkin();

  if (skin.id === "rebus") {
    return (
      <div className="rebus-page-wrapper">
        <main id="main-content" className="rebus-poster rebus-subpage">
          <header className="rebus-top-meta">
            <span>DHEERAJ C. · BENGALURU, INDIA</span>
            <span>RESUME · 2026</span>
          </header>

          <h1 className="rebus-sub-headline">
            <span className="rebus-serif-word">Curriculum</span>{" "}
            <StickerTicket top="RESUME" bottom="PDF 2026" /> Vitae{" "}
            <StickerCoffee /> &amp;{" "}
            <StickerOvalStamp top="CSE '27" bottom="8.44 CGPA" color="#e11d48" />{" "}
            record <StickerBarcode />
          </h1>

          <div className="rebus-inline-pills">
            <a href="/Resume.pdf" download className="rebus-pill-action is-ink">
              <ArrowDown width={14} height={14} />
              <span>Download PDF</span>
            </a>
            <a href="mailto:hello@tomlin7.com" className="rebus-pill-action">
              <span>hello@tomlin7.com</span>
              <ArrowUpRight width={14} height={14} />
            </a>
            <a href="/resume.txt" className="rebus-pill-action">
              <span>plain text</span>
              <ArrowUpRight width={14} height={14} />
            </a>
          </div>

          <div className="rebus-resume-sections">
            {data.resume.map((section) => (
              <section
                key={section.heading}
                id={section.heading.replaceAll(" ", "-")}
                className="rebus-resume-block"
              >
                <h2 className="rebus-resume-heading">{section.heading}</h2>
                <div className="rebus-resume-body">
                  {section.content.split(/\n\n+/).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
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
            <span className="sb-manila-tag">DHEERAJ C. · BENGALURU</span>
            <span className="sb-manila-tag is-tilted">RESUME · 2026</span>
          </header>

          <h1 className="sb-sub-title">
            Curriculum <span className="sb-highlight">Vitae</span>
          </h1>

          <div className="sb-scrap-links">
            <a href="/Resume.pdf" download className="sb-scrap-btn is-yellow">
              <ArrowDown width={14} height={14} />
              <span>Download PDF</span>
            </a>
            <a href="mailto:hello@tomlin7.com" className="sb-scrap-btn">
              <span>hello@tomlin7.com</span>
              <ArrowUpRight width={14} height={14} />
            </a>
            <a href="/resume.txt" className="sb-scrap-btn">
              <span>plain text</span>
              <ArrowUpRight width={14} height={14} />
            </a>
          </div>

          <div className="sb-resume-stack">
            {data.resume.map((section, idx) => (
              <section
                key={section.heading}
                id={section.heading.replaceAll(" ", "-")}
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
                  <h2 className="sb-resume-heading">{section.heading}</h2>
                  <div className="sb-resume-body">
                    {section.content.split(/\n\n+/).map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (skin.id === "bohemian") {
    return (
      <div className="boho-page-wrapper">
        <BohemianBackdrop variant="sub" />
        <main id="main-content" className="boho-canvas">
          <header className="boho-top-ribbon">
            <span>DHEERAJ C. · BENGALURU</span>
            <span>CURRICULUM VITAE</span>
          </header>

          <h1 className="boho-sub-title">
            Journey &amp; <span className="boho-italic">Record</span>
          </h1>

          <div className="boho-pill-wrap">
            <a href="/Resume.pdf" download className="boho-pill-btn is-terracotta">
              <ArrowDown width={14} height={14} />
              <span>Download PDF</span>
            </a>
            <a href="mailto:hello@tomlin7.com" className="boho-pill-btn">
              <span>hello@tomlin7.com</span>
              <ArrowUpRight width={14} height={14} />
            </a>
            <a href="/resume.txt" className="boho-pill-btn">
              <span>plain text</span>
              <ArrowUpRight width={14} height={14} />
            </a>
          </div>

          <div className="boho-resume-list">
            {data.resume.map((section) => (
              <section
                key={section.heading}
                id={section.heading.replaceAll(" ", "-")}
                className="boho-linen-card"
              >
                <h2 className="boho-card-title is-sm">{section.heading}</h2>
                <div className="boho-prose-copy">
                  {section.content.split(/\n\n+/).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>
    );
  }

  return (
    <main id="main-content" className="reading-page">
      <PageHeading title="Resume" description="Dheeraj C. · Bengaluru, India">
        <div className="heading-links">
          <a
            className="text-link inline-flex items-center gap-1"
            href="/Resume.pdf"
            download
          >
            <span>download pdf</span>
            <ArrowDown width={13} height={13} aria-hidden="true" />
          </a>
          <a
            className="small-link inline-flex items-center gap-1"
            href="mailto:hello@tomlin7.com"
          >
            <span>hello@tomlin7.com</span>
            <ArrowUpRight width={13} height={13} aria-hidden="true" />
          </a>
        </div>
      </PageHeading>
      {data.resume.map((section) => (
        <details
          className="resume-section resume-disclosure"
          id={section.heading.replaceAll(" ", "-")}
          key={section.heading}
          data-koi-avoid
        >
          <summary>
            <h2>{section.heading}</h2>
          </summary>
          <div className="resume-text">
            {section.content.split(/\n\n+/).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </details>
      ))}
      <p className="margin-note">
        <a
          className="text-link inline-flex items-center gap-1"
          href="/resume.txt"
        >
          <span>plain text</span>
          <ArrowUpRight width={13} height={13} aria-hidden="true" />
        </a>
      </p>
      <PageFooter />
    </main>
  );
}
