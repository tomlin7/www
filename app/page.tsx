import Link from "next/link";
import { socials } from "@/lib/site";

export default function HomePage() {
  return (
    <main className="home-content" id="main-content">
      <div className="home-hero" data-koi-avoid>
        <div className="hero-kicker">
          <span className="hero-indicator" aria-hidden="true" />
          <span>Independent mind · systems &amp; software</span>
          <span className="hero-location">India / everywhere</span>
        </div>
        <h1>
          Making the
          <br />
          <span>invisible</span> work.
        </h1>
        <div className="hero-bottom">
          <p className="hero-description">
            Hey, I&apos;m Dheeraj — an engineer drawn to the parts of software you
            don&apos;t always see. I build tools, systems, and playful things for
            the web.
          </p>
          <div className="hero-details">
            <p>
              Currently at <Link href="/resume#professional-experience">Valura.Ai</Link>.
              Previously OZI &amp; NIT Calicut.
            </p>
            <p>
              Lately building <Link href="/projects/hiroshi-os">Hiroshi</Link> and{" "}
              <Link href="/projects/biscuit">biscuit</Link>.
            </p>
          </div>
        </div>
        <div className="hero-footer">
          <Link className="hero-cta" href="/projects">
            Explore selected work <span aria-hidden="true">↗</span>
          </Link>
          <div className="social-links" aria-label="Social links">
            {socials.map(({ label, href }, i) => (
              <span key={label}>
                {i > 0 && <span className="link-divider"> / </span>}
                <a
                  href={href}
                  target={href.startsWith("https") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              </span>
            ))}
          </div>
          <span className="hero-index">01 — 04</span>
        </div>
      </div>
    </main>
  );
}
