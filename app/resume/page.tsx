import { ArrowDown, ArrowUpRight } from "@mojilibrary/react";
import data from "@/lib/portfolio";
import { PageHeading } from "@/components/page-heading";
import { PageFooter } from "@/components/page-footer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Resume",
  "Dheeraj C. — experience, education, systems projects, research, and technical skills.",
  "/resume",
);

export default function ResumePage() {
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
        <a className="text-link inline-flex items-center gap-1" href="/resume.txt">
          <span>plain text</span>
          <ArrowUpRight width={13} height={13} aria-hidden="true" />
        </a>
      </p>
      <PageFooter />
    </main>
  );
}
