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
import { SkinMoodboardModal } from "@/components/skin-moodboard-modal";

interface SkinContextValue {
  skin: SkinDefinition;
  dialIndex: number;
  isSpinning: boolean;
  muted: boolean;
  isMoodboardOpen: boolean;
  setSkinByIndex: (index: number, silent?: boolean) => void;
  nextSkin: () => void;
  prevSkin: () => void;
  spinRandom: () => void;
  toggleMute: () => void;
  openMoodboard: () => void;
  closeMoodboard: () => void;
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
  const [isMoodboardOpen, setIsMoodboardOpen] = useState(false);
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
        requestAnimationFrame(() => {
          setSkinIndex(idx);
          setDialIndex(idx);
        });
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

    const totalSteps = 16 + Math.floor(Math.random() * 12);
    let currentStep = 0;
    const direction = Math.random() > 0.5 ? 1 : -1;
    let tempIndex = dialIndex;

    const tick = () => {
      tempIndex =
        ((tempIndex + direction) % SKINS.length + SKINS.length) % SKINS.length;
      setDialIndex(tempIndex);
      radioSound.playTick(0.85 + (currentStep / totalSteps) * 0.4);

      currentStep += 1;
      if (currentStep < totalSteps) {
        const progress = currentStep / totalSteps;
        const delay = 25 + Math.pow(progress, 2.5) * 220;
        spinTimerRef.current = window.setTimeout(tick, delay);
      } else {
        setSkinIndex(tempIndex);
        setIsSpinning(false);
        spinTimerRef.current = null;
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

  const openMoodboard = useCallback(() => setIsMoodboardOpen(true), []);
  const closeMoodboard = useCallback(() => setIsMoodboardOpen(false), []);

  const handleSelectSkinId = useCallback(
    (skinId: string) => {
      const idx = SKINS.findIndex((s) => s.id === skinId);
      if (idx >= 0) {
        setSkinByIndex(idx);
      }
    },
    [setSkinByIndex],
  );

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
        isMoodboardOpen,
        setSkinByIndex,
        nextSkin,
        prevSkin,
        spinRandom,
        toggleMute,
        openMoodboard,
        closeMoodboard,
      }}
    >
      {children}
      <SkinMoodboardModal
        skin={SKINS[dialIndex] ?? skin}
        isOpen={isMoodboardOpen}
        onClose={closeMoodboard}
        onSelectSkin={handleSelectSkinId}
      />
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
