"use client";

import { useCallback, type ReactNode } from "react";
import { useHydrated, useLocalStorage } from "@/lib/storage";

export type ArabicFontSize = "sm" | "md" | "lg" | "xl";

export interface UserPreferences {
  arabicSize: ArabicFontSize;
  showTransliteration: boolean;
  showTranslation: boolean;
}

const STORAGE_KEY = "dzikrgo:preferences:v1";

const DEFAULT_PREFERENCES: UserPreferences = {
  arabicSize: "md",
  showTransliteration: true,
  showTranslation: true,
};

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

  return {
    prefs,
    hydrated,
    setArabicSize,
    toggleTransliteration,
    toggleTranslation,
  };
}
