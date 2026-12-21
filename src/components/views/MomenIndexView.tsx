"use client";

import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CalendarDays } from "lucide-react";
import type { PrayerCollection } from "@/types/prayer";
import { HijriMonthsGrid } from "@/components/hijri/HijriMonthsGrid";
import { ActionCard, PageHeader, SectionHeader } from "@/components/ui";

export function MomenIndexView({ collections }: { collections: PrayerCollection[] }) {
  return (
    <Stack spacing={4}>
      <div>
        <PageHeader
          badge="Kategori 4 — Ibadah Khusus & Musiman"
          badgeIcon={<CalendarDays size={14} />}
          title="Doa Ibadah Khusus & Momen Hijriah"
          description="Doa khusus untuk shalat sunnah, bulan Rajab, Ramadan, Hari Arafah, hari raya, serta panduan 12 bulan Hijriah yang otomatis menyoroti bulan berjalan."
        />

        <Grid container spacing={2.5}>
          {collections.map((col) => {
            const isRajab = col.slug === "bulan-rajab";
            return (
              <Grid key={col.slug} size={{ xs: 12, sm: 6 }}>
                <ActionCard
                  href={`/momen/${col.slug}`}
                  highlight={isRajab ? "secondary" : "none"}
                  footerLabel="Buka kumpulan doa"
                  padding={2.75}
                >
                  {col.hijriMonth && (
                    <Chip
                      size="small"
                      label={`Bulan Hijriah ke-${col.hijriMonth}`}
                      color="secondary"
                      variant="outlined"
                      sx={{ height: 24, fontSize: "0.72rem", mb: 1 }}
                    />
                  )}
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {col.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 0.75, lineHeight: 1.6 }}
                  >
                    {col.description}
                  </Typography>
                </ActionCard>
              </Grid>
            );
          })}
        </Grid>
      </div>

      <Stack spacing={2}>
        <SectionHeader
          title="Kalender 12 Bulan Hijriah"
          subtitle="Bulan Hijriah yang sedang berlangsung otomatis ditandai. Kamu bisa menambah doa khusus tiap bulan kapan saja lewat Supabase."
        />
        <HijriMonthsGrid />
      </Stack>
    </Stack>
  );
}
