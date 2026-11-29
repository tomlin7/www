import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  readTime: string;
  content: string;
}

const JOURNAL_DIR = path.join(process.cwd(), "journal");

function humanize(text: string): string {
  return text
    .replace(/^(\d{4}-\d{2}-\d{2}-?)/, "")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDate(input: unknown, fallback: string): string {
  if (input instanceof Date && !Number.isNaN(input.getTime())) {
    return input.toISOString().slice(0, 10);
  }
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
      return trimmed.slice(0, 10);
    }
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  return fallback;
}

function calculateReadTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function getJournalEntries(): JournalEntry[] {
  if (!fs.existsSync(JOURNAL_DIR)) {
    return [];
  }

  const files = fs.readdirSync(JOURNAL_DIR).filter((file) => {
    const lower = file.toLowerCase();
    return (
      (lower.endsWith(".md") || lower.endsWith(".markdown")) &&
      lower !== "readme.md"
    );
  });

  const entries: JournalEntry[] = files.map((file) => {
    const fullPath = path.join(JOURNAL_DIR, file);
    const raw = fs.readFileSync(fullPath, "utf8");
    const stat = fs.statSync(fullPath);
    const { data, content } = matter(raw);

    const slug = file.replace(/\.(md|markdown)$/i, "");

    // Title resolution: frontmatter > first markdown h1 > humanized slug
    let title = typeof data.title === "string" ? data.title.trim() : "";
    if (!title) {
      const headingMatch = content.match(/^#\s+(.+)$/m);
      title = headingMatch ? headingMatch[1].trim() : humanize(slug);
    }

    // Date resolution: frontmatter > filename prefix > file mtime
    const fileDateMatch = slug.match(/^(\d{4}-\d{2}-\d{2})/);
    const fallbackDate = fileDateMatch
      ? fileDateMatch[1]
      : stat.mtime.toISOString().slice(0, 10);
    const date = formatDate(data.date, fallbackDate);

    // Description resolution: frontmatter > first paragraph
    let description =
      typeof data.description === "string" ? data.description.trim() : "";
    if (!description) {
      const cleanContent = content
        .replace(/^#+\s+.*$/gm, "")
        .replace(/```[\s\S]*?```/g, "")
        .trim();
      const firstParagraph = cleanContent.split(/\n\s*\n/)[0] || "";
      description =
        firstParagraph.replace(/\s+/g, " ").slice(0, 180) +
        (firstParagraph.length > 180 ? "..." : "");
    }

    // Tags
    let tags: string[] = [];
    if (Array.isArray(data.tags)) {
      tags = data.tags.map((t) => String(t).trim()).filter(Boolean);
    } else if (typeof data.tags === "string") {
      tags = data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    }

    return {
      slug,
      title,
      date,
      description,
      tags,
      readTime: calculateReadTime(content),
      content,
    };
  });

  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

export function getJournalEntry(slug: string): JournalEntry | undefined {
  const entries = getJournalEntries();
  return entries.find((entry) => entry.slug === slug);
}

export function getJournalSlugs(): string[] {
  return getJournalEntries().map((entry) => entry.slug);
}
