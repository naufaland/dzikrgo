"use client";

import { useCallback, type ReactNode } from "react";
import { useHydrated, useLocalStorage } from "@/lib/storage";

export type ArabicFontSize = "sm" | "md" | "lg" | "xl";

export interface UserPreferences {
  arabicSize: ArabicFontSize;
  showTransliteration: boolean;
  showTranslation: boolean;
  hijriOffset: -1 | 0 | 1;
}

const STORAGE_KEY = "dzikrgo:preferences:v1";

const DEFAULT_PREFERENCES: UserPreferences = {
  arabicSize: "md",
  showTransliteration: true,
  showTranslation: true,
  hijriOffset: 0,
};

// Dipertahankan sebagai pass-through agar impor lama tetap kompatibel.
// Setiap komponen membaca localStorage via useSyncExternalStore langsung sehingga
// batas <Suspense> yang di-stream tetap 100% cocok dengan SSR saat hydration.
export function PreferencesProvider({ children }: { children: ReactNode }) {
  return children;
}

export function usePreferences() {
  const hydrated = useHydrated();
  const [savedPrefs, setSavedPrefs] = useLocalStorage<UserPreferences>(
    STORAGE_KEY,
    DEFAULT_PREFERENCES
  );

  const prefs: UserPreferences = hydrated
    ? { ...DEFAULT_PREFERENCES, ...savedPrefs }
    : DEFAULT_PREFERENCES;

  const setArabicSize = useCallback(
    (arabicSize: ArabicFontSize) => {
      setSavedPrefs((prev) => ({ ...DEFAULT_PREFERENCES, ...prev, arabicSize }));
    },
    [setSavedPrefs]
  );

  const toggleTransliteration = useCallback(() => {
    setSavedPrefs((prev) => {
      const merged = { ...DEFAULT_PREFERENCES, ...prev };
      return { ...merged, showTransliteration: !merged.showTransliteration };
    });
  }, [setSavedPrefs]);

  const toggleTranslation = useCallback(() => {
    setSavedPrefs((prev) => {
      const merged = { ...DEFAULT_PREFERENCES, ...prev };
      return { ...merged, showTranslation: !merged.showTranslation };
    });
  }, [setSavedPrefs]);

  const setHijriOffset = useCallback(
    (hijriOffset: -1 | 0 | 1) => {
      setSavedPrefs((prev) => ({ ...DEFAULT_PREFERENCES, ...prev, hijriOffset }));
    },
    [setSavedPrefs]
  );

  return {
    prefs,
    hydrated,
    setArabicSize,
    toggleTransliteration,
    toggleTranslation,
    setHijriOffset,
  };
}
