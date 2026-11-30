import data from "@/content/portfolio.json";
import { WritingListView, type WritingItem } from "@/components/writing-list-view";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Blog",
  "Engineering notes by Dheeraj.",
  "/blog",
);

export default function BlogPage() {
  const items: WritingItem[] = data.posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    meta: `${post.category.toLowerCase()} / ${post.readTime}`,
    href: `/blog/${post.slug}`,
    formattedDate: new Date(`${post.date}T00:00:00Z`).toLocaleDateString(
      "en-GB",
      {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      },
    ),
  }));

  return (
    <WritingListView
      kind="blog"
      title="Blog"
      items={items}
      rssHref="/rss.xml"
    />
  );
}
