"use client";

import { useCallback, useMemo } from "react";
import Stack from "@mui/material/Stack";
import type { PrayerItem } from "@/types/prayer";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useHydrated, useLocalStorage } from "@/lib/storage";
import { ReaderControls } from "./ReaderControls";
import { PrayerCard } from "./PrayerCard";

interface PrayerListClientProps {
  collectionSlug: string;
  prayers: PrayerItem[];
  enableRoutineCounter?: boolean;
}

const EMPTY_COUNTS: Record<string, number> = {};

function getTodayKey(collectionSlug: string): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `dzikrgo:progress:${collectionSlug}:${yyyy}-${mm}-${dd}`;
}

export function PrayerListClient({
  collectionSlug,
  prayers,
  enableRoutineCounter = false,
}: PrayerListClientProps) {
  const hydrated = useHydrated();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const storageKey = useMemo(
    () =>
      hydrated
        ? getTodayKey(collectionSlug)
        : `dzikrgo:progress:${collectionSlug}:ssr`,
    [hydrated, collectionSlug]
  );
  const [counts, setCounts] = useLocalStorage<Record<string, number>>(
    storageKey,
    EMPTY_COUNTS
  );

  const hasAnyCounter =
    enableRoutineCounter || prayers.some((p) => p.repeatCount > 1);

  const handleIncrement = useCallback(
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

  const handleResetOne = useCallback(
    (slug: string) => {
      setCounts((prev) => ({ ...prev, [slug]: 0 }));
    },
    [setCounts]
  );

  const handleResetAll = useCallback(() => {
    setCounts(EMPTY_COUNTS);
  }, [setCounts]);

  const completedCount = prayers.filter(
    (p) => (counts[p.slug] ?? 0) >= p.repeatCount
  ).length;

  return (
    <Stack spacing={2.5}>
      <ReaderControls
        showReset={hasAnyCounter}
        onResetProgress={handleResetAll}
        completedCount={completedCount}
        totalCount={prayers.length}
      />

      <Stack spacing={2}>
        {prayers.map((prayer, idx) => (
          <PrayerCard
            key={prayer.slug}
            prayer={prayer}
            index={idx}
            bookmarked={isBookmarked(prayer.slug)}
            onToggleBookmark={toggleBookmark}
            enableCounter={enableRoutineCounter}
            currentCount={counts[prayer.slug] ?? 0}
            onIncrement={() => handleIncrement(prayer.slug, prayer.repeatCount)}
            onResetCounter={() => handleResetOne(prayer.slug)}
          />
        ))}
      </Stack>
    </Stack>
  );
}
