import Link from "next/link";
import { ArrowLeft } from "@mojilibrary/react";
import { socials } from "@/lib/site";

export function PageFooter() {
  return (
    <footer className="page-footer">
      <Link href="/" className="inline-flex items-center gap-1.5">
        <ArrowLeft width={14} height={14} aria-hidden="true" />
        <span>home</span>
      </Link>
      <div className="footer-socials">
        {socials.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("https") ? "_blank" : undefined}
            rel="noopener noreferrer"
          >
            {label}
          </a>
        ))}
      </div>
      <span className="copyright">© {new Date().getFullYear()} Dheeraj</span>
    </footer>
  );
}
