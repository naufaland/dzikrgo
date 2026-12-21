"use client";

import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { SunMedium } from "lucide-react";
import type { PrayerCollection } from "@/types/prayer";
import { ActionCard, IconBadge, PageHeader } from "@/components/ui";

export function RutinIndexView({ collections }: { collections: PrayerCollection[] }) {
  return (
    <Stack spacing={1}>
      <PageHeader
        badge="Kategori 1 — Prioritas Utama"
        badgeIcon={<SunMedium size={14} />}
        title="Dzikir Rutin Harian"
        description="Rangkaian dzikir berurutan sesuai sunnah lengkap dengan jumlah pengulangan dan tombol hitung otomatis yang tersimpan per hari."
      />

      <Grid container spacing={2.5}>
        {collections.map((col, idx) => (
          <Grid key={col.slug} size={{ xs: 12, sm: 6 }}>
            <ActionCard
              href={`/rutin/${col.slug}`}
              footerLabel="Mulai membaca"
              padding={2.75}
            >
              <IconBadge size="sm">{idx + 1}</IconBadge>
              <Typography variant="subtitle1" sx={{ mt: 1.5, fontWeight: 700 }}>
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
        ))}
      </Grid>
    </Stack>
  );
}
