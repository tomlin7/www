"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function PaperFold() {
  const pathname = usePathname();
  const isTerminal = pathname === "/terminal";
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={isTerminal ? "/" : "/terminal"}
      className="paper-fold-corner"
      aria-label={
        isTerminal
          ? "Exit terminal and return to website"
          : "Open unkernel Linux terminal"
      }
      title={
        isTerminal
          ? "Exit terminal (← return to site)"
          : "Open unkernel Linux terminal (>_)"
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-koi-avoid
    >
      <div
        className={`paper-fold-wrap${hovered ? " is-hovered" : ""}${isTerminal ? " is-active" : ""}`}
      >
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="paper-fold-svg"
        >
          <defs>
            <filter
              id="peel-shadow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feDropShadow
                dx="-2"
                dy="2"
                stdDeviation="2.5"
                floodColor="#000000"
                floodOpacity="0.75"
              />
            </filter>
            <linearGradient
              id="peel-hole"
              x1="0"
              y1="0"
              x2="64"
              y2="64"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0a0a0c" />
              <stop offset="100%" stopColor="#141416" />
            </linearGradient>
            <linearGradient
              id="peel-flap"
              x1="64"
              y1="0"
              x2="8"
              y2="56"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#48484d" />
              <stop offset="35%" stopColor="#323236" />
              <stop offset="100%" stopColor="#1c1c1f" />
            </linearGradient>
            <linearGradient
              id="peel-crease"
              x1="0"
              y1="0"
              x2="64"
              y2="64"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
            </linearGradient>
          </defs>

          {/* Exposed dark corner beneath the fold */}
          <polygon points="0,0 64,0 64,64" fill="url(#peel-hole)" />

          {/* Deep crease shadow underneath the fold line */}
          <line
            x1="0"
            y1="0"
            x2="64"
            y2="64"
            stroke="rgba(0,0,0,0.85)"
            strokeWidth="3"
          />

          {/* Folded paper flap */}
          <polygon
            points="0,0 64,64 0,64"
            fill="url(#peel-flap)"
            filter="url(#peel-shadow)"
          />

          {/* Diagonal crease highlight */}
          <line
            x1="0"
            y1="0"
            x2="64"
            y2="64"
            stroke="url(#peel-crease)"
            strokeWidth="1"
          />

          {/* Flap edge subtle highlights */}
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="64"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="64"
            x2="64"
            y2="64"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        </svg>

        {/* Peek icon inside the corner hole */}
        <span className="paper-fold-hint" aria-hidden="true">
          {isTerminal ? "✕" : ">_"}
        </span>
      </div>
    </Link>
  );
}
