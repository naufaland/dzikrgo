"use client";

import Stack from "@mui/material/Stack";
import type { PrayerItem } from "@/types/prayer";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useCollectionProgress } from "@/hooks/usePrayerProgress";
import { ReaderControls } from "./ReaderControls";
import { PrayerCard } from "./PrayerCard";

interface PrayerListClientProps {
  collectionSlug: string;
  prayers: PrayerItem[];
  enableRoutineCounter?: boolean;
}

export function PrayerListClient({
  collectionSlug,
  prayers,
  enableRoutineCounter = false,
}: PrayerListClientProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { counts, increment, resetOne, resetAll } =
    useCollectionProgress(collectionSlug);

  const hasAnyCounter =
    enableRoutineCounter || prayers.some((p) => p.repeatCount > 1);

  const completedCount = prayers.filter(
    (p) => (counts[p.slug] ?? 0) >= p.repeatCount
  ).length;

  return (
    <Stack spacing={2.5}>
      <ReaderControls
        showReset={hasAnyCounter}
        onResetProgress={resetAll}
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
            onIncrement={() => increment(prayer.slug, prayer.repeatCount)}
            onResetCounter={() => resetOne(prayer.slug)}
          />
        ))}
      </Stack>
    </Stack>
  );
}
