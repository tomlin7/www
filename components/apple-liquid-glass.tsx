"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type AppleWallpaperKind = "sunset" | "tahoe";

const WALLPAPER_STORAGE_KEY = "tomlin7-apple-wallpaper";

export function useAppleWallpaper() {
  const [wallpaper, setWallpaperState] = useState<AppleWallpaperKind>("sunset");

  useEffect(() => {
    const saved = window.localStorage.getItem(WALLPAPER_STORAGE_KEY);
    if (saved === "tahoe" || saved === "sunset") {
      document.documentElement.dataset.appleWallpaper = saved;
      window.requestAnimationFrame(() => setWallpaperState(saved));
    } else {
      document.documentElement.dataset.appleWallpaper = "sunset";
    }
  }, []);

  const setWallpaper = (next: AppleWallpaperKind) => {
    setWallpaperState(next);
    window.localStorage.setItem(WALLPAPER_STORAGE_KEY, next);
    document.documentElement.dataset.appleWallpaper = next;
  };

  const toggleWallpaper = () => {
    setWallpaper(wallpaper === "sunset" ? "tahoe" : "sunset");
  };

  const wallpaperSrc =
    wallpaper === "tahoe"
      ? "/ios16/wallpaper-tahoe.webp"
      : "/ios16/wallpaper-sunset.webp";

  return { wallpaper, wallpaperSrc, setWallpaper, toggleWallpaper };
}

export const APPLE_GLASS_CARD_CONFIG = JSON.stringify({
  cornerRadius: 28,
  zRadius: 38,
  blurAmount: 0.18,
  refraction: 0.95,
  chromAberration: 0.12,
  edgeHighlight: 0.24,
  specular: 0.22,
  fresnel: 1.15,
  saturation: 0.22,
  brightness: -0.1,
  shadowOpacity: 0.3,
  shadowSpread: 16,
  floating: true,
});

export const APPLE_GLASS_PILL_CONFIG = JSON.stringify({
  cornerRadius: 24,
  zRadius: 28,
  blurAmount: 0.16,
  refraction: 0.92,
  chromAberration: 0.12,
  edgeHighlight: 0.26,
  specular: 0.24,
  fresnel: 1.15,
  brightness: -0.1,
  button: true,
});

interface AppleLiquidGlassStageProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "div" | "main";
  style?: React.CSSProperties;
  refractionTrigger?: unknown;
}

export function AppleLiquidGlassStage({
  children,
  className,
  id,
  as = "div",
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
    const cleanupGuards: Array<() => void> = [];

    // Let interactive links, buttons, tabs, and range sliders inside floating widgets
    // handle clicks/drags normally without triggering whole-widget dragging.
    const handleGuardPointerDown = (e: PointerEvent) => {
      const current = e.currentTarget as HTMLElement | null;
      const target = e.target;
      if (!current || !(target instanceof Element)) return;
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="tab"]',
      );
      if (interactive && interactive !== current) {
        e.stopPropagation();
      }
    };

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

        for (const el of glassElements) {
          el.addEventListener("pointerdown", handleGuardPointerDown);
          cleanupGuards.push(() =>
            el.removeEventListener("pointerdown", handleGuardPointerDown),
          );
        }

        const instance = await LiquidGlass.init({
          root,
          glassElements,
          defaults: {
            blurAmount: 0.18,
            refraction: 0.95,
            chromAberration: 0.12,
            edgeHighlight: 0.24,
            specular: 0.22,
            fresnel: 1.15,
            zRadius: 38,
            cornerRadius: 28,
            opacity: 1.0,
            saturation: 0.22,
            tintStrength: 0.04,
            brightness: -0.1,
            shadowOpacity: 0.3,
            shadowSpread: 16,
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

    const id = window.requestAnimationFrame(() => {
      void mountGlass();
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(id);
      for (const off of cleanupGuards) off();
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

  if (as === "main") {
    return (
      <main
        id={id}
        ref={rootRef as React.RefObject<HTMLElement>}
        className={className}
        style={style}
      >
        {children}
      </main>
    );
  }

  return (
    <div id={id} ref={rootRef} className={className} style={style}>
      {children}
    </div>
  );
}
