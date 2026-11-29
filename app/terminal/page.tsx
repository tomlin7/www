import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Terminal (unkernel)",
  "In-browser Linux 7.x WebAssembly environment powered by unkernel.",
  "/terminal",
);

export default function TerminalPage() {
  return (
    <div className="terminal-container">
      <header className="terminal-topbar" data-koi-avoid>
        <div className="terminal-topbar-left">
          <Link href="/" className="terminal-back-btn">
            ← exit
          </Link>
          <span className="terminal-title">tomlin7 ~ unkernel</span>
          <span className="terminal-badge">linux 7.x wasm</span>
        </div>
        <div className="terminal-topbar-right">
          <span className="terminal-tip">
            ctrl-a n (new shell) • wland (gui)
          </span>
          <a
            href="https://github.com/pithings/unkernel"
            target="_blank"
            rel="noopener noreferrer"
            className="terminal-source-link"
          >
            pithings/unkernel ↗
          </a>
        </div>
      </header>

      <main className="terminal-viewport">
        <iframe
          src="https://unkernel.dev/?data=1"
          title="unkernel Linux Environment"
          className="terminal-frame"
          allow="clipboard-read; clipboard-write; fullscreen"
        />
      </main>
    </div>
  );
}
