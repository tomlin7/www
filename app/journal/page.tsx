import { WritingListView, type WritingItem } from "@/components/writing-list-view";
import { pageMetadata } from "@/lib/site";
import { getJournalEntries } from "@/lib/journal";

export const metadata = pageMetadata(
  "Journal",
  "Daily engineering logs, quick notes, and experiments by Dheeraj.",
  "/journal",
);

export default function JournalPage() {
  const entries = getJournalEntries();
  const items: WritingItem[] = entries.map((entry) => ({
    slug: entry.slug,
    title: entry.title,
    date: entry.date,
    meta: `${entry.tags.length > 0 ? entry.tags.join(" / ") : "log"} / ${entry.readTime}`,
    description: entry.description,
    href: `/journal/${entry.slug}`,
    formattedDate: new Date(`${entry.date}T00:00:00Z`).toLocaleDateString(
      "en-GB",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      },
    ),
  }));

  return (
    <WritingListView
      kind="journal"
      title="Journal"
      description="Daily logs, quick thoughts, and ongoing technical experiments."
      items={items}
    />
  );
}
