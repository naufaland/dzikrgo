"use client";

import { useMemo } from "react";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { PrayerCollection } from "@/types/prayer";
import type { AppIconName } from "@/theme/icons";
import type { GradientSurfaceTone } from "@/theme/tokens";
import { HijriMonthsGrid } from "@/components/hijri/HijriMonthsGrid";
import { FeatureCard, PageHeader, SectionHeader } from "@/components/ui";
import { getHijriDate } from "@/lib/hijri";
import { useHydrated } from "@/lib/storage";

interface MomenMeta {
  icon: AppIconName;
  tone: GradientSurfaceTone;
  tagLabel: string;
}

const MOMEN_META: Record<string, MomenMeta> = {
  "bulan-rajab": {
    icon: "moonStars",
    tone: "amber",
    tagLabel: "Bulan ke-7 • Bulan Haram",
  },
  "bulan-ramadan": {
    icon: "moon",
    tone: "emerald",
    tagLabel: "Bulan ke-9 • Bulan Suci",
  },
  "shalat-sunnah": {
    icon: "sparkles",
    tone: "indigo",
    tagLabel: "Istikharah • Dhuha • Tahajud",
  },
  "hari-raya-awal-bulan": {
    icon: "calendar",
    tone: "coral",
    tagLabel: "Idul Fitri • Arafah • Hilal",
  },
};

const FALLBACK_META: MomenMeta = MOMEN_META["bulan-ramadan"];

interface MomenIndexViewProps {
  collections: PrayerCollection[];
  prayerCountBySlug: Record<string, number>;
}

export function MomenIndexView({
  collections,
  prayerCountBySlug,
}: MomenIndexViewProps) {
  const hydrated = useHydrated();

  const currentHijriMonth = useMemo(() => {
    if (!hydrated) return null;
    return getHijriDate(new Date()).month;
  }, [hydrated]);

  const totalPrayers = useMemo(
    () =>
      collections.reduce(
        (sum, col) => sum + (prayerCountBySlug[col.slug] ?? 0),
        0
      ),
    [collections, prayerCountBySlug]
  );

  return (
    <Stack spacing={4.5}>
      <Stack spacing={0}>
        <PageHeader
          title="Ibadah Khusus & Momen Hijriah"
          description="Doa pilihan untuk bulan Rajab, Ramadan, shalat sunnah, Hari Arafah, hari raya, serta panduan kalender 12 bulan Hijriah."
          summaryLabel={`${collections.length} Koleksi • ${totalPrayers} Doa`}
          summaryIcon="calendar"
        />

        <Grid container spacing={2.25}>
          {collections.map((col) => {
            const meta = MOMEN_META[col.slug] ?? FALLBACK_META;
            const prayerCount = prayerCountBySlug[col.slug] ?? 0;
            const isCurrentMonthCollection =
              currentHijriMonth !== null &&
              col.hijriMonth === currentHijriMonth;

            return (
              <Grid key={col.slug} size={{ xs: 12, sm: 6 }}>
                <FeatureCard
                  href={`/momen/${col.slug}`}
                  tone={meta.tone}
                  icon={meta.icon}
                  tagLabel={meta.tagLabel}
                  liveBadgeLabel={
                    isCurrentMonthCollection ? "Bulan Ini" : undefined
                  }
                  title={col.title}
                  description={col.description}
                  ctaLabel="Buka Doa"
                  footerStart={
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 700,
                        fontSize: "0.76rem",
                        color: "rgba(255, 255, 255, 0.9)",
                      }}
                    >
                      {prayerCount} doa pilihan
                    </Typography>
                  }
                />
              </Grid>
            );
          })}
        </Grid>
      </Stack>

      <Stack spacing={2}>
        <SectionHeader
          title="Kalender 12 Bulan Hijriah"
          subtitle="Pilih bulan untuk melihat keutamaan, status bulan haram, dan kumpulan doa yang dianjurkan."
        />
        <HijriMonthsGrid />
      </Stack>
    </Stack>
  );
}
