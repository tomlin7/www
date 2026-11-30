import Link from "next/link";
import { ArrowUpRight } from "@mojilibrary/react";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
import { pageMetadata } from "@/lib/site";
import { getJournalEntries } from "@/lib/journal";

export const metadata = pageMetadata(
  "Journal",
  "Daily engineering logs, quick notes, and experiments by Dheeraj.",
  "/journal",
);

export default function JournalPage() {
  const entries = getJournalEntries();

  return (
    <main id="main-content" className="reading-page">
      <PageHeading
        title="Journal"
        description="Daily logs, quick thoughts, and ongoing technical experiments."
      >
        <span className="small-link" style={{ opacity: 0.6 }}>
          {entries.length} {entries.length === 1 ? "entry" : "entries"}
        </span>
      </PageHeading>
      <div className="writing-list">
        {entries.map((entry) => (
          <article className="writing-row" key={entry.slug} data-koi-avoid>
            <time dateTime={entry.date}>
              {new Date(`${entry.date}T00:00:00Z`).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
            <div>
              <Link className="writing-title" href={`/journal/${entry.slug}`}>
                <h2>{entry.title}</h2>
                <ArrowUpRight width={15} height={15} aria-hidden="true" />
              </Link>
              <p className="tech-stack">
                {entry.tags.length > 0 ? entry.tags.join(" / ") : "log"}{" "}
                <span aria-hidden="true">/</span> {entry.readTime}
              </p>
              {entry.description && (
                <p
                  className="project-description"
                  style={{
                    marginTop: "0.35rem",
                    fontSize: "0.88rem",
                    opacity: 0.8,
                  }}
                >
                  {entry.description}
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
