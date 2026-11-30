import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { ArrowLeft, ArrowUpRight } from "@mojilibrary/react";
import { PageFooter } from "@/components/page-footer";
import { pageMetadata, siteUrl } from "@/lib/site";
import { getJournalEntry, getJournalSlugs } from "@/lib/journal";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getJournalSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();

  return {
    ...pageMetadata(entry.title, entry.description, `/journal/${slug}`),
    alternates: {
      types: {
        "text/markdown": `${siteUrl}/journal/${slug}/raw`,
      },
    },
    openGraph: {
      title: `${entry.title} | tomlin7`,
      description: entry.description,
      type: "article",
      publishedTime: `${entry.date}T00:00:00Z`,
      authors: ["Dheeraj C."],
      tags: entry.tags,
    },
  };
}

export default async function JournalEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) notFound();

  const html = marked.parse(entry.content, { async: false });

  return (
    <main id="main-content" className="reading-page article-page">
      <header className="article-heading">
        <Link href="/journal" className="small-link inline-flex items-center gap-1.5">
          <ArrowLeft width={14} height={14} aria-hidden="true" />
          <span>all entries</span>
        </Link>
        <p className="eyebrow">
          <time dateTime={entry.date}>{entry.date}</time> / {entry.readTime}
        </p>
        <h1>{entry.title}</h1>
        <div className="article-tools">
          <span>{entry.tags.length > 0 ? entry.tags.join(", ") : "journal"}</span>
          <a href={`/journal/${slug}/raw`} className="inline-flex items-center gap-1">
            <span>read as markdown</span>
            <ArrowUpRight width={13} height={13} aria-hidden="true" />
          </a>
        </div>
      </header>
      <article
        className="article-prose"
        data-koi-avoid
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <PageFooter />
    </main>
  );
}
