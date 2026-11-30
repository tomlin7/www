"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { DEFAULT_SKIN, SKINS, type SkinDefinition } from "@/lib/skins";
import { radioSound } from "@/lib/radio-sound";

interface SkinContextValue {
  skin: SkinDefinition;
  dialIndex: number;
  isSpinning: boolean;
  muted: boolean;
  setSkinByIndex: (index: number, silent?: boolean) => void;
  nextSkin: () => void;
  prevSkin: () => void;
  spinRandom: () => void;
  toggleMute: () => void;
}

const SkinContext = createContext<SkinContextValue | null>(null);

const STORAGE_KEY = "tomlin7-skin-id";

export function SkinProvider({ children }: { children: React.ReactNode }) {
  const defaultIndex = SKINS.findIndex((s) => s.id === DEFAULT_SKIN.id);
  const [skinIndex, setSkinIndex] = useState<number>(
    defaultIndex >= 0 ? defaultIndex : 0,
  );
  const [dialIndex, setDialIndex] = useState<number>(
    defaultIndex >= 0 ? defaultIndex : 0,
  );
  const [isSpinning, setIsSpinning] = useState(false);
  const [muted, setMuted] = useState(false);
  const spinTimerRef = useRef<number | null>(null);

  // Hydrate from URL param or localStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlSkin = params.get("skin");
    const savedSkin = window.localStorage.getItem(STORAGE_KEY);
    const targetId = urlSkin || savedSkin;
    if (targetId) {
      const idx = SKINS.findIndex((s) => s.id === targetId);
      if (idx >= 0) {
        setSkinIndex(idx);
        setDialIndex(idx);
      }
    }
  }, []);

  const skin = SKINS[skinIndex] ?? DEFAULT_SKIN;

  // Apply data attributes to <html> so CSS & layout respond immediately
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.skin = skin.id;
    root.dataset.layout = skin.layout;
    root.dataset.themeMode = skin.isDark ? "dark" : "light";
    window.localStorage.setItem(STORAGE_KEY, skin.id);
  }, [skin]);

  const clearSpin = useCallback(() => {
    if (spinTimerRef.current !== null) {
      window.clearTimeout(spinTimerRef.current);
      spinTimerRef.current = null;
    }
  }, []);

  const setSkinByIndex = useCallback(
    (index: number, silent = false) => {
      clearSpin();
      setIsSpinning(false);
      const normalized = ((index % SKINS.length) + SKINS.length) % SKINS.length;
      setSkinIndex(normalized);
      setDialIndex(normalized);
      if (!silent) {
        radioSound.playTick(1.2);
      }
    },
    [clearSpin],
  );

  const nextSkin = useCallback(() => {
    setSkinByIndex(skinIndex + 1);
  }, [setSkinByIndex, skinIndex]);

  const prevSkin = useCallback(() => {
    setSkinByIndex(skinIndex - 1);
  }, [setSkinByIndex, skinIndex]);

  const spinRandom = useCallback(() => {
    clearSpin();
    setIsSpinning(true);
    radioSound.playStaticSweep(0.32);

    // Pick a target at least 7 stations away for a satisfying flywheel spin
    const offset = 7 + Math.floor(Math.random() * (SKINS.length - 10));
    const totalSteps = 11;
    let step = 0;
    const startIdx = dialIndex;
    const targetIdx = (startIdx + offset) % SKINS.length;

    const tick = () => {
      step++;
      const progress = step / totalSteps;
      // Ease-out quadratic progression across stations
      const eased = 1 - Math.pow(1 - progress, 2);
      const currentDial =
        Math.round(startIdx + offset * eased) % SKINS.length;

      setDialIndex(currentDial);
      radioSound.playTick(1 + (1 - progress) * 1.5);

      if (step < totalSteps) {
        const delay = 36 + Math.pow(progress, 2.2) * 155;
        spinTimerRef.current = window.setTimeout(tick, delay);
      } else {
        setDialIndex(targetIdx);
        setSkinIndex(targetIdx);
        setIsSpinning(false);
        radioSound.playLock();
      }
    };

    spinTimerRef.current = window.setTimeout(tick, 30);
  }, [clearSpin, dialIndex]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      radioSound.muted = next;
      return next;
    });
  }, []);

  useEffect(() => {
    return () => clearSpin();
  }, [clearSpin]);

  return (
    <SkinContext.Provider
      value={{
        skin,
        dialIndex,
        isSpinning,
        muted,
        setSkinByIndex,
        nextSkin,
        prevSkin,
        spinRandom,
        toggleMute,
      }}
    >
      {children}
    </SkinContext.Provider>
  );
}

export function useSkin() {
  const ctx = useContext(SkinContext);
  if (!ctx) {
    throw new Error("useSkin must be used within a SkinProvider");
  }
  return ctx;
}
