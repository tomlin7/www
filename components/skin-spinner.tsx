"use client";

import { useRef, useState } from "react";
import { MoreHorizontal } from "@mojilibrary/react";
import { useSkin } from "@/components/skin-provider";
import { SKINS } from "@/lib/skins";

const STEP_PX = 48;

export function SkinSpinner() {
  const { skin, dialIndex, setSkinByIndex, nextSkin, prevSkin } = useSkin();

  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const dragStartX = useRef<number | null>(null);
  const lastStepDelta = useRef(0);
  const baseIndex = useRef(dialIndex);

  const expanded = hovered || dragging;
  const activeSkin = SKINS[dialIndex] ?? skin;

  const handleWheel = (e: React.WheelEvent) => {
    if (!expanded) return;
    e.preventDefault();
    if (e.deltaY > 0 || e.deltaX > 0) {
      nextSkin();
    } else if (e.deltaY < 0 || e.deltaX < 0) {
      prevSkin();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartX.current = e.clientX;
    baseIndex.current = dialIndex;
    lastStepDelta.current = 0;
    setDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    const stepDelta = Math.round(-dx / STEP_PX);
    setDragOffset(dx - -stepDelta * STEP_PX);

    if (stepDelta !== lastStepDelta.current) {
      lastStepDelta.current = stepDelta;
      setSkinByIndex(baseIndex.current + stepDelta);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStartX.current = null;
    setDragging(false);
    setDragOffset(0);
  };

  return (
    <aside
      className={`wheel-root${expanded ? " is-expanded" : ""}${dragging ? " is-dragging" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        if (!dragging) setHovered(false);
      }}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && !dragging) {
          setHovered(false);
        }
      }}
      onWheel={handleWheel}
      aria-label="Theme wheel"
      data-koi-avoid
    >
      {!expanded ? (
        <div className="wheel-pill" aria-hidden="true">
          <MoreHorizontal width={16} height={16} />
        </div>
      ) : (
        <div className="wheel-deck">
          <div className="wheel-label">
            <span
              className="wheel-num"
              style={{ color: activeSkin.accent }}
            >
              {String(activeSkin.number).padStart(2, "0")}
            </span>
            <span className="wheel-name">{activeSkin.name}</span>
          </div>

          <div
            className="wheel-track-viewport"
            role="slider"
            aria-label="Drag or scroll to switch style"
            aria-valuemin={1}
            aria-valuemax={SKINS.length}
            aria-valuenow={activeSkin.number}
            tabIndex={0}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") nextSkin();
              if (e.key === "ArrowLeft") prevSkin();
            }}
          >
            <div
              className="wheel-needle"
              style={{ backgroundColor: activeSkin.accent }}
            />
            <div
              className="wheel-track"
              style={{
                transform: `translateX(calc(50% - ${dialIndex * STEP_PX + STEP_PX / 2}px + ${dragOffset * 0.35}px))`,
              }}
            >
              {SKINS.map((s, idx) => (
                <div
                  key={s.id}
                  className={`wheel-stop${idx === dialIndex ? " is-active" : ""}`}
                  style={{ width: `${STEP_PX}px` }}
                  onClick={() => {
                    if (Math.abs(dragOffset) < 4) setSkinByIndex(idx);
                  }}
                >
                  <span className="wheel-subtick" />
                  <span
                    className="wheel-maintick"
                    style={
                      idx === dialIndex
                        ? { backgroundColor: s.accent }
                        : undefined
                    }
                  />
                  <span className="wheel-subtick" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
