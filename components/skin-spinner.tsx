"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  MoreHorizontal,
  RotateRight,
  VolumeMute,
  VolumeUp,
} from "@mojilibrary/react";
import { useSkin } from "@/components/skin-provider";
import { SKINS } from "@/lib/skins";

export function SkinSpinner() {
  const {
    skin,
    dialIndex,
    isSpinning,
    muted,
    setSkinByIndex,
    nextSkin,
    prevSkin,
    spinRandom,
    toggleMute,
    openMoodboard,
  } = useSkin();

  const [hovered, setHovered] = useState(false);
  const expanded = hovered || isSpinning;
  const activeDialSkin = SKINS[dialIndex] ?? skin;

  const handleWheel = (e: React.WheelEvent) => {
    if (!expanded) return;
    e.preventDefault();
    if (e.deltaY > 0 || e.deltaX > 0) {
      nextSkin();
    } else if (e.deltaY < 0 || e.deltaX < 0) {
      prevSkin();
    }
  };

  return (
    <aside
      className={`radio-spinner-root${expanded ? " is-expanded" : ""}${isSpinning ? " is-spinning" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setHovered(false);
        }
      }}
      onWheel={handleWheel}
      aria-label="Design skin radio tuner"
      data-koi-avoid
    >
      {!expanded ? (
        <button
          type="button"
          className="radio-pill-trigger"
          onClick={spinRandom}
          aria-label="Expand design radio tuner"
        >
          <MoreHorizontal width={18} height={18} />
        </button>
      ) : (
        <div className="radio-tuner-deck">
          <div className="radio-tuner-header">
            <div className="radio-station-readout">
              <span
                className="radio-freq-badge"
                style={{ color: activeDialSkin.accent }}
              >
                FM {String(activeDialSkin.number).padStart(2, "0")}
              </span>
              <span className="radio-station-name">{activeDialSkin.name}</span>
              <span className="radio-station-tag">
                {activeDialSkin.tagline}
              </span>
            </div>
            <div className="radio-header-actions">
              <button
                type="button"
                className="radio-spec-btn"
                onClick={openMoodboard}
                title="View All 4 Posters & Design Spec"
              >
                <Eye width={13} height={13} />
                <span>MOODBOARD</span>
              </button>
              <button
                type="button"
                className="radio-icon-btn"
                onClick={toggleMute}
                aria-label={muted ? "Unmute radio sound" : "Mute radio sound"}
                title={muted ? "Unmute sound" : "Mute sound"}
              >
                {muted ? (
                  <VolumeMute width={15} height={15} />
                ) : (
                  <VolumeUp width={15} height={15} />
                )}
              </button>
            </div>
          </div>

          <div className="radio-dial-row">
            <button
              type="button"
              className="radio-icon-btn"
              onClick={prevSkin}
              aria-label="Previous design skin"
              title="Previous station"
            >
              <ChevronLeft width={16} height={16} />
            </button>

            <div
              className="radio-dial-window"
              role="slider"
              aria-label="Design style frequency dial"
              aria-valuemin={1}
              aria-valuemax={SKINS.length}
              aria-valuenow={activeDialSkin.number}
              tabIndex={0}
            >
              <div
                className="radio-dial-needle"
                style={{ backgroundColor: activeDialSkin.accent }}
              />
              <div
                className="radio-dial-track"
                style={{
                  transform: `translateX(calc(50% - ${dialIndex * 18 + 9}px))`,
                }}
              >
                {SKINS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`radio-tick-item${idx === dialIndex ? " is-active" : ""}`}
                    onClick={() => setSkinByIndex(idx)}
                    title={`${s.number}. ${s.name}`}
                    aria-label={`Select ${s.name}`}
                  >
                    <span
                      className="radio-tick-mark"
                      style={
                        idx === dialIndex
                          ? { backgroundColor: s.accent }
                          : undefined
                      }
                    />
                    {idx % 5 === 0 && (
                      <span className="radio-tick-num">
                        {String(s.number).padStart(2, "0")}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="radio-icon-btn"
              onClick={nextSkin}
              aria-label="Next design skin"
              title="Next station"
            >
              <ChevronRight width={16} height={16} />
            </button>

            <button
              type="button"
              className={`radio-spin-btn${isSpinning ? " spinning" : ""}`}
              onClick={spinRandom}
              aria-label="Spin to random design skin"
              title="Spin dial"
              style={{ borderColor: activeDialSkin.accent }}
            >
              <RotateRight width={15} height={15} />
              <span>SPIN</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
