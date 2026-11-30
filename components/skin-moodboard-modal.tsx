"use client";

import { useEffect } from "react";
import { Close } from "@mojilibrary/react";
import type { SkinDefinition } from "@/lib/skins";
import { SKINS } from "@/lib/skins";

interface SkinMoodboardModalProps {
  skin: SkinDefinition;
  isOpen: boolean;
  onClose: () => void;
  onSelectSkin: (skinId: string) => void;
}

export function SkinMoodboardModal({
  skin,
  isOpen,
  onClose,
  onSelectSkin,
}: SkinMoodboardModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="moodboard-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${skin.name} Design Spec & Moodboard`}
    >
      <div
        className="moodboard-dialog"
        onClick={(e) => e.stopPropagation()}
        style={{
          borderColor: skin.accent,
        }}
      >
        {/* Header Bar */}
        <div className="moodboard-header">
          <div className="moodboard-header-meta">
            <span
              className="moodboard-freq"
              style={{ backgroundColor: skin.accent, color: skin.isDark ? "#09090b" : "#ffffff" }}
            >
              FM {String(skin.number).padStart(2, "0")}
            </span>
            <div>
              <h2 className="moodboard-title">{skin.name}</h2>
              <p className="moodboard-tagline">{skin.tagline}</p>
            </div>
          </div>
          <button
            type="button"
            className="moodboard-close-btn"
            onClick={onClose}
            aria-label="Close moodboard modal"
          >
            <Close width={20} height={20} />
          </button>
        </div>

        {/* 4 Poster Artwork Gallery */}
        <div className="moodboard-posters-grid">
          {skin.posters.map((posterUrl, idx) => (
            <div key={posterUrl} className="moodboard-poster-card">
              <div className="moodboard-poster-img-wrap">
                <img
                  src={posterUrl}
                  alt={`${skin.name} poster study #${idx + 1}`}
                  loading="lazy"
                  className="moodboard-poster-img"
                />
              </div>
              <div className="moodboard-poster-footer">
                <span className="moodboard-poster-num">
                  STUDY 0{idx + 1}{" // "}{skin.name.toUpperCase()}
                </span>
                <span className="moodboard-poster-chip">PROMPT STUDY</span>
              </div>
            </div>
          ))}
        </div>

        {/* Style Specification & Prompt Engineering Data */}
        <div className="moodboard-specs-panel">
          <div className="moodboard-spec-col">
            <span className="moodboard-spec-label">CORE VISUAL ELEMENTS</span>
            <p className="moodboard-spec-val">{skin.coreElements}</p>
          </div>
          <div className="moodboard-spec-col">
            <span className="moodboard-spec-label">MOOD &amp; BRAND APPLICATION</span>
            <p className="moodboard-spec-val">{skin.mood}</p>
          </div>
          <div className="moodboard-spec-col moodboard-spec-meta">
            <div>
              <span className="moodboard-spec-label">LAYOUT ARCHETYPE</span>
              <p className="moodboard-spec-badge">{skin.layout}</p>
            </div>
            <div>
              <span className="moodboard-spec-label">ACCENT PALETTE</span>
              <div className="moodboard-color-swatch-row">
                <span
                  className="moodboard-swatch"
                  style={{ backgroundColor: skin.accent }}
                  title={skin.accent}
                />
                <span className="moodboard-hex">{skin.accent.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Style Switcher Strip */}
        <div className="moodboard-all-styles-section">
          <span className="moodboard-spec-label">
            EXPLORE ALL 50 DESIGN MOVEMENTS (UX PLANET CATALOG)
          </span>
          <div className="moodboard-styles-scroller">
            {SKINS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`moodboard-style-pill${s.id === skin.id ? " is-active" : ""}`}
                style={
                  s.id === skin.id
                    ? { borderColor: s.accent, backgroundColor: `${s.accent}22` }
                    : undefined
                }
                onClick={() => onSelectSkin(s.id)}
              >
                <span className="moodboard-pill-num">
                  {String(s.number).padStart(2, "0")}
                </span>
                <span className="moodboard-pill-name">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
