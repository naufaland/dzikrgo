"use client";

import { useMemo } from "react";
import Grid from "@mui/material/Grid";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PrayerCollection } from "@/types/prayer";
import type { AppIconName } from "@/theme/icons";
import type { GradientSurfaceTone } from "@/theme/tokens";
import { FeatureCard, PageHeader } from "@/components/ui";
import { useHydrated, useLocalStorage } from "@/lib/storage";

export interface RoutinePrayerSummary {
  slug: string;
  repeatCount: number;
}

interface RoutineMeta {
  icon: AppIconName;
  tone: GradientSurfaceTone;
  timeLabel: string;
}

const ROUTINE_META: Record<string, RoutineMeta> = {
  "dzikir-pagi": {
    icon: "sunrise",
    tone: "amber",
    timeLabel: "Subuh – Terbit Matahari",
  },
  "dzikir-petang": {
    icon: "sunset",
    tone: "coral",
    timeLabel: "Ashar – Maghrib",
  },
  "setelah-sholat": {
    icon: "sparkles",
    tone: "emerald",
    timeLabel: "5 Waktu Shalat Fardhu",
  },
  "sebelum-tidur": {
    icon: "moonSleep",
    tone: "indigo",
    timeLabel: "Malam Sebelum Istirahat",
  },
  "kalimat-thayyibah": {
    icon: "tasbih",
    tone: "teal",
    timeLabel: "Setiap Saat • Dzikir Harian",
  },
};

const FALLBACK_META: RoutineMeta = ROUTINE_META["setelah-sholat"];
const EMPTY_COUNTS: Record<string, number> = {};

function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function getRecommendedRoutineSlug(hour: number): string | null {
  if (hour >= 4 && hour < 11) return "dzikir-pagi";
  if (hour >= 15 && hour < 19) return "dzikir-petang";
  if (hour >= 20 || hour < 4) return "sebelum-tidur";
  return null;
}

interface RoutineCardProps {
  collection: PrayerCollection;
  prayers: RoutinePrayerSummary[];
  todayDate: string | null;
  isRecommendedNow: boolean;
  wide?: boolean;
}

function RoutineCard({
  collection,
  prayers,
  todayDate,
  isRecommendedNow,
  wide = false,
}: RoutineCardProps) {
  const meta = ROUTINE_META[collection.slug] ?? FALLBACK_META;
  const storageKey = todayDate
    ? `dzikrgo:progress:${collection.slug}:${todayDate}`
    : `dzikrgo:progress:${collection.slug}:ssr`;

  const [counts] = useLocalStorage<Record<string, number>>(
    storageKey,
    EMPTY_COUNTS
  );

  const totalCount = prayers.length;
  const completedCount = todayDate
    ? prayers.filter((p) => (counts[p.slug] ?? 0) >= p.repeatCount).length
    : 0;
  const progressPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isDone = totalCount > 0 && completedCount === totalCount;
  const isInProgress = completedCount > 0 && !isDone;

  const ctaLabel = isDone ? "Selesai" : isInProgress ? "Lanjutkan" : "Mulai";

  return (
    <FeatureCard
      href={`/rutin/${collection.slug}`}
      tone={meta.tone}
      icon={meta.icon}
      tagLabel={meta.timeLabel}
      liveBadgeLabel={isRecommendedNow ? "Waktu Sekarang" : undefined}
      title={collection.title}
      description={collection.description}
      ctaLabel={ctaLabel}
      ctaIcon={isDone ? "checkCircle" : "arrowRight"}
      wide={wide}
      footerStart={
        <Stack
          spacing={0.65}
          sx={{
            flex: 1,
            width: wide ? { sm: "100%" } : undefined,
            maxWidth: wide ? { xs: 190, sm: 180 } : 190,
          }}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                fontSize: "0.74rem",
                color: "rgba(255, 255, 255, 0.92)",
              }}
            >
              {completedCount > 0
                ? `${completedCount}/${totalCount} selesai`
                : `${totalCount} bacaan`}
            </Typography>
            {completedCount > 0 && (
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  color: "rgba(255, 255, 255, 0.8)",
                }}
              >
                {progressPct}%
              </Typography>
            )}
          </Stack>

          <LinearProgress
            variant="determinate"
            value={progressPct}
            sx={{
              height: 6,
              borderRadius: "999px",
              bgcolor: "rgba(255, 255, 255, 0.2)",
              "& .MuiLinearProgress-bar": {
                borderRadius: "999px",
                bgcolor: "#ffffff",
              },
            }}
          />
        </Stack>
      }
    />
  );
}

interface RutinIndexViewProps {
  collections: PrayerCollection[];
  prayersByCollection: Record<string, RoutinePrayerSummary[]>;
}

export function RutinIndexView({
  collections,
  prayersByCollection,
}: RutinIndexViewProps) {
  const hydrated = useHydrated();

  const timeContext = useMemo(() => {
    if (!hydrated) {
      return {
        todayDate: null as string | null,
        recommendedSlug: null as string | null,
      };
    }
    const now = new Date();
    return {
      todayDate: getTodayDateString(),
      recommendedSlug: getRecommendedRoutineSlug(now.getHours()),
    };
  }, [hydrated]);

  const totalPrayers = useMemo(
    () =>
      collections.reduce(
        (sum, col) => sum + (prayersByCollection[col.slug]?.length ?? 0),
        0
      ),
    [collections, prayersByCollection]
  );

  return (
    <Stack spacing={0}>
      <PageHeader
        title="Dzikir Rutin Harian"
        description="Rangkaian dzikir berurutan sesuai sunnah lengkap dengan penghitung otomatis yang tersimpan harian di perangkatmu."
        summaryLabel={`${collections.length} Rangkaian • ${totalPrayers} Bacaan`}
        summaryIcon="sun"
      />

      <Grid container spacing={2.25}>
        {collections.map((col, idx) => {
          const isLastOdd =
            collections.length % 2 === 1 && idx === collections.length - 1;
          return (
            <Grid
              key={col.slug}
              size={{ xs: 12, sm: isLastOdd ? 12 : 6 }}
            >
              <RoutineCard
                collection={col}
                prayers={prayersByCollection[col.slug] ?? []}
                todayDate={timeContext.todayDate}
                isRecommendedNow={timeContext.recommendedSlug === col.slug}
                wide={isLastOdd}
              />
            </Grid>
          );
        })}
      </Grid>
    </Stack>
  );
}
