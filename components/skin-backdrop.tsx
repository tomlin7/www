"use client";

import { useSkin } from "@/components/skin-provider";

export function SkinBackdrop() {
  const { skin } = useSkin();
  const id = skin.id;

  return (
    <div className="skin-backdrop" aria-hidden="true" data-skin-bg={id}>
      {/* Aurora / Ethereal / Glassmorphism / Neo Frutiger Aero */}
      {(id === "aurora" ||
        id === "ethereal" ||
        id === "glassmorphism" ||
        id === "neo-frutiger-aero") && (
        <div className="bg-atmosphere">
          <div className="atmo-orb atmo-orb-1" />
          <div className="atmo-orb atmo-orb-2" />
          <div className="atmo-orb atmo-orb-3" />
        </div>
      )}

      {/* Synthwave / Vaporwave Horizon Grid */}
      {(id === "synthwave" || id === "vaporwave") && (
        <div className="bg-retro-horizon">
          <div className="retro-sun" />
          <div className="retro-grid" />
        </div>
      )}

      {/* Bauhaus Geometric Primitives */}
      {id === "bauhaus" && (
        <svg
          className="bg-svg-layer"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="130" cy="170" r="95" fill="#dc2626" opacity="0.14" />
          <rect
            x="1180"
            y="120"
            width="160"
            height="160"
            fill="#eab308"
            opacity="0.16"
          />
          <polygon
            points="1260,780 1390,560 1130,560"
            fill="#2563eb"
            opacity="0.14"
          />
          <line
            x1="0"
            y1="280"
            x2="1440"
            y2="280"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.08"
          />
          <line
            x1="280"
            y1="0"
            x2="280"
            y2="900"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.08"
          />
        </svg>
      )}

      {/* Memphis Squiggles & Shapes */}
      {id === "memphis" && (
        <svg
          className="bg-svg-layer"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M 80 180 Q 110 140 140 180 T 200 180 T 260 180"
            fill="none"
            stroke="#ff2e63"
            strokeWidth="6"
            opacity="0.35"
          />
          <path
            d="M 1160 680 Q 1190 640 1220 680 T 1280 680 T 1340 680"
            fill="none"
            stroke="#08d9d6"
            strokeWidth="6"
            opacity="0.4"
          />
          <circle
            cx="1280"
            cy="220"
            r="44"
            fill="none"
            stroke="#facc15"
            strokeWidth="8"
            opacity="0.45"
          />
          <polygon
            points="140,720 195,630 250,720"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="6"
            opacity="0.35"
          />
        </svg>
      )}

      {/* Art Deco Sunburst & Frame Lines */}
      {id === "art-deco" && (
        <svg
          className="bg-svg-layer"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#f59e0b" strokeWidth="1" opacity="0.16" fill="none">
            <rect x="28" y="28" width="1384" height="844" />
            <rect x="38" y="38" width="1364" height="824" />
            <path d="M28 96 L96 28 M1412 96 L1344 28 M28 804 L96 872 M1412 804 L1344 872" />
            <circle cx="720" cy="0" r="320" />
            <circle cx="720" cy="0" r="240" />
            <circle cx="720" cy="0" r="160" />
          </g>
        </svg>
      )}

      {/* Classical / Baroque / Victorian / Filigree / Acanthus / Gothic Frame */}
      {(id === "neoclassical" ||
        id === "baroque" ||
        id === "filigree" ||
        id === "acanthus" ||
        id === "victorian" ||
        id === "art-nouveau" ||
        id === "gothic" ||
        id === "dark-magic-academia") && (
        <svg
          className="bg-svg-layer"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <rect
            x="24"
            y="24"
            width="1392"
            height="852"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.15"
          />
          <rect
            x="32"
            y="32"
            width="1376"
            height="836"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.1"
          />
        </svg>
      )}

      {/* Cybercore / Utilitarian HUD Crosshairs */}
      {(id === "cybercore" || id === "utilitarian") && (
        <div className="bg-hud-grid" />
      )}
    </div>
  );
}
