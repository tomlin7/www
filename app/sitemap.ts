import type { MetadataRoute } from "next";
import data from "@/content/portfolio.json";
import { navigation, siteUrl } from "@/lib/site";
import { projects } from "@/lib/projects";
import { getJournalEntries } from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const journalEntries = getJournalEntries();
  return [
    ...navigation.map(({ href }) => ({
      url: `${siteUrl}${href === "/" ? "" : href}`,
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : 0.8,
    })),
    {
      url: `${siteUrl}/terminal`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...data.posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...journalEntries.map((entry) => ({
      url: `${siteUrl}/journal/${entry.slug}`,
      lastModified: new Date(`${entry.date}T00:00:00Z`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
