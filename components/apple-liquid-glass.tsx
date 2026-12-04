"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface AppleLiquidGlassStageProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  refractionTrigger?: unknown;
}

export function AppleLiquidGlassStage({
  children,
  className,
  style,
  refractionTrigger,
}: AppleLiquidGlassStageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<{
    destroy: () => void;
    markChanged: (el?: HTMLElement) => void;
  } | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;

    async function mountGlass() {
      if (!root) return;
      try {
        const { LiquidGlass } = await import("@ybouane/liquidglass");
        if (cancelled) return;

        const glassElements = Array.from(root.children).filter(
          (el): el is HTMLElement =>
            el instanceof HTMLElement && el.dataset.liquidGlass === "true",
        );

        if (glassElements.length === 0) return;

        const instance = await LiquidGlass.init({
          root,
          glassElements,
          defaults: {
            blurAmount: 0.09,
            refraction: 0.78,
            chromAberration: 0.08,
            edgeHighlight: 0.24,
            specular: 0.45,
            fresnel: 1.0,
            zRadius: 36,
            opacity: 1.0,
            saturation: 0.18,
            tintStrength: 0.06,
            shadowOpacity: 0.26,
            shadowSpread: 18,
            shadowOffsetY: 6,
          },
        });

        if (cancelled) {
          instance.destroy();
          return;
        }
        root.dataset.glassReady = "true";
        instanceRef.current = instance;
      } catch {
        delete root.dataset.glassReady;
      }
    }

    const timer = window.setTimeout(() => {
      void mountGlass();
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (root) {
        delete root.dataset.glassReady;
      }
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!instanceRef.current) return;
    const id = window.requestAnimationFrame(() => {
      instanceRef.current?.markChanged();
    });
    return () => window.cancelAnimationFrame(id);
  }, [refractionTrigger]);

  return (
    <div ref={rootRef} className={className} style={style}>
      {children}
    </div>
  );
}
