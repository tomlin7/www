import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Terminal (unkernel)",
  "In-browser Linux 7.x WebAssembly environment powered by unkernel.",
  "/terminal",
);

export default function TerminalPage() {
  return (
    <main className="terminal-container">
      <iframe
        src="https://unkernel.dev/?data=1"
        title="unkernel Linux Environment"
        className="terminal-frame"
        allow="clipboard-read; clipboard-write; fullscreen"
      />
    </main>
  );
}
