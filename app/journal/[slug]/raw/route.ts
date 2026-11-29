import { getJournalEntry, getJournalSlugs } from "@/lib/journal";

export function generateStaticParams() {
  return getJournalSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const entry = getJournalEntry(slug);
  if (!entry) return new Response("Entry not found", { status: 404 });

  return new Response(`# ${entry.title}\n\n${entry.content}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
