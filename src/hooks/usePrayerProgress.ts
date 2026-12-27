"use client";

import { useCallback, useMemo } from "react";
import { useHydrated, useLocalStorage } from "@/lib/storage";

const EMPTY_COUNTS: Record<string, number> = {};

export function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function getProgressStorageKey(
  collectionSlug: string,
  todayDate: string | null
): string {
  return `dzikrgo:progress:${collectionSlug}:${todayDate ?? "ssr"}`;
}

export function useCollectionProgress(collectionSlug: string) {
  const hydrated = useHydrated();
  const storageKey = useMemo(
    () =>
      getProgressStorageKey(
        collectionSlug,
        hydrated ? getTodayDateString() : null
      ),
    [hydrated, collectionSlug]
  );

  const [counts, setCounts] = useLocalStorage<Record<string, number>>(
    storageKey,
    EMPTY_COUNTS
  );

  const increment = useCallback(
    (slug: string, repeatCount: number) => {
      setCounts((prev) => {
        const next = (prev[slug] ?? 0) + 1;
        if (typeof navigator !== "undefined" && "vibrate" in navigator) {
          try {
            navigator.vibrate(next === repeatCount ? [35, 50, 70] : 12);
          } catch {
            // Abaikan jika browser memblokir vibration
          }
        }
        return { ...prev, [slug]: next };
      });
    },
    [setCounts]
  );

  const resetOne = useCallback(
    (slug: string) => {
      setCounts((prev) => ({ ...prev, [slug]: 0 }));
    },
    [setCounts]
  );

  const resetAll = useCallback(() => {
    setCounts(EMPTY_COUNTS);
  }, [setCounts]);

  return { counts, increment, resetOne, resetAll };
}
