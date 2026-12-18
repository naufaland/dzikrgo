"use client";

import { useCallback } from "react";
import { useHydrated, useLocalStorage } from "@/lib/storage";

export interface TasbihPreset {
  id: string;
  label: string;
  arabic: string;
  latin: string;
  defaultTarget: number;
}

export const TASBIH_PRESETS: TasbihPreset[] = [
  {
    id: "subhanallah",
    label: "Tasbih",
    arabic: "سُبْحَانَ اللَّهِ",
    latin: "Subḥānallāh",
    defaultTarget: 33,
  },
  {
    id: "alhamdulillah",
    label: "Tahmid",
    arabic: "الْحَمْدُ لِلَّهِ",
    latin: "Alḥamdulillāh",
    defaultTarget: 33,
  },
  {
    id: "allahuakbar",
    label: "Takbir",
    arabic: "اللَّهُ أَكْبَرُ",
    latin: "Allāhu akbar",
    defaultTarget: 33,
  },
  {
    id: "istighfar",
    label: "Istighfar",
    arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
    latin: "Astagfirullāhal-'aẓīm",
    defaultTarget: 100,
  },
  {
    id: "tahlil",
    label: "Tahlil",
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    latin: "Lā ilāha illallāh",
    defaultTarget: 100,
  },
  {
    id: "shalawat",
    label: "Shalawat",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ",
    latin: "Allāhumma ṣalli 'alā nabiyyinā Muḥammad",
    defaultTarget: 33,
  },
];

interface TasbihState {
  count: number;
  totalCount: number;
  target: number; // 0 = bebas tanpa batas
  presetId: string;
  vibrate: boolean;
}

const STORAGE_KEY = "dzikrgo:tasbih:v1";

const DEFAULT_STATE: TasbihState = {
  count: 0,
  totalCount: 0,
  target: 33,
  presetId: "subhanallah",
  vibrate: true,
};

export function useTasbih() {
  const hydrated = useHydrated();
  const [savedState, setState] = useLocalStorage<TasbihState>(
    STORAGE_KEY,
    DEFAULT_STATE
  );

  const state: TasbihState = { ...DEFAULT_STATE, ...savedState };

  const activePreset =
    TASBIH_PRESETS.find((p) => p.id === state.presetId) ?? TASBIH_PRESETS[0];

  const increment = useCallback(() => {
    setState((prev) => {
      const merged = { ...DEFAULT_STATE, ...prev };
      const nextCount = merged.count + 1;
      const reachedTarget = merged.target > 0 && nextCount === merged.target;

      if (
        merged.vibrate &&
        typeof navigator !== "undefined" &&
        "vibrate" in navigator
      ) {
        try {
          navigator.vibrate(reachedTarget ? [40, 60, 80] : 15);
        } catch {
          // Abaikan jika browser memblokir vibration
        }
      }

      return {
        ...merged,
        count: nextCount,
        totalCount: merged.totalCount + 1,
      };
    });
  }, [setState]);

  const resetCount = useCallback(() => {
    setState((prev) => ({ ...DEFAULT_STATE, ...prev, count: 0 }));
  }, [setState]);

  const resetAll = useCallback(() => {
    setState((prev) => ({ ...DEFAULT_STATE, ...prev, count: 0, totalCount: 0 }));
  }, [setState]);

  const setTarget = useCallback(
    (target: number) => {
      setState((prev) => ({ ...DEFAULT_STATE, ...prev, target }));
    },
    [setState]
  );

  const selectPreset = useCallback(
    (presetId: string) => {
      const preset = TASBIH_PRESETS.find((p) => p.id === presetId);
      setState((prev) => {
        const merged = { ...DEFAULT_STATE, ...prev };
        return {
          ...merged,
          presetId,
          target: preset ? preset.defaultTarget : merged.target,
          count: 0,
        };
      });
    },
    [setState]
  );

  const toggleVibrate = useCallback(() => {
    setState((prev) => {
      const merged = { ...DEFAULT_STATE, ...prev };
      return { ...merged, vibrate: !merged.vibrate };
    });
  }, [setState]);

  return {
    ...state,
    hydrated,
    activePreset,
    increment,
    resetCount,
    resetAll,
    setTarget,
    selectPreset,
    toggleVibrate,
  };
}
