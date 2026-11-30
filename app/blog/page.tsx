import Link from "next/link";
import { ArrowUpRight } from "@mojilibrary/react";
import data from "@/content/portfolio.json";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Blog",
  "Engineering notes by Dheeraj.",
  "/blog",
);

export default function BlogPage() {
  return (
    <main id="main-content" className="reading-page">
      <PageHeading title="Blog">
        <a href="/rss.xml" className="small-link inline-flex items-center gap-1">
          <span>rss</span>
          <ArrowUpRight width={13} height={13} aria-hidden="true" />
        </a>
      </PageHeading>
      <div className="writing-list">
        {data.posts.map((post) => (
          <article className="writing-row" key={post.slug}>
            <time dateTime={post.date}>
              {new Date(`${post.date}T00:00:00Z`).toLocaleDateString("en-GB", {
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
            <div>
              <Link className="writing-title" href={`/blog/${post.slug}`}>
                <h2>{post.title}</h2>
                <ArrowUpRight width={15} height={15} aria-hidden="true" />
              </Link>
              <p className="tech-stack">
                {post.category.toLowerCase()} <span aria-hidden="true">/</span>{" "}
                {post.readTime}
              </p>
            </div>
          </article>
        ))}
      </div>
      <PageFooter />
    </main>
  );
}
