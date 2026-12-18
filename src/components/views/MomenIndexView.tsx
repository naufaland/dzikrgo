"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { PrayerCollection } from "@/types/prayer";
import { HijriMonthsGrid } from "@/components/hijri/HijriMonthsGrid";

export function MomenIndexView({ collections }: { collections: PrayerCollection[] }) {
  return (
    <Stack spacing={4}>
      <Stack spacing={1}>
        <Box>
          <Chip
            size="small"
            icon={<CalendarDays size={14} />}
            label="Kategori 4 — Ibadah Khusus & Musiman"
            color="primary"
            variant="outlined"
          />
        </Box>
        <Typography variant="h4" component="h1" sx={{ fontSize: { xs: "1.6rem", sm: "2rem" } }}>
          Doa Ibadah Khusus &amp; Momen Hijriah
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 660 }}>
          Doa khusus untuk shalat sunnah, bulan Rajab, Ramadan, Hari Arafah, hari raya, serta panduan 12 bulan Hijriah yang otomatis menyoroti bulan berjalan.
        </Typography>
      </Stack>

      <Grid container spacing={2.5}>
        {collections.map((col) => {
          const isRajab = col.slug === "bulan-rajab";
          return (
            <Grid key={col.slug} size={{ xs: 12, sm: 6 }}>
              <Card
                sx={{
                  height: "100%",
                  borderColor: isRajab ? "secondary.main" : "divider",
                  transition: "border-color 150ms ease",
                  "&:hover": {
                    borderColor: isRajab ? "secondary.main" : "primary.main",
                  },
                }}
              >
                <CardActionArea
                  component={Link}
                  href={`/momen/${col.slug}`}
                  sx={{ height: "100%", display: "flex", alignItems: "stretch" }}
                >
                  <CardContent
                    sx={{
                      width: "100%",
                      p: 2.75,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 2,
                    }}
                  >
                    <Box>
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
                    </Box>

                    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: "primary.main" }}>
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>
                        Buka kumpulan doa
                      </Typography>
                      <ArrowRight size={14} />
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Stack spacing={2}>
        <Box>
          <Typography variant="h6">Kalender 12 Bulan Hijriah</Typography>
          <Typography variant="caption" color="text.secondary">
            Bulan Hijriah yang sedang berlangsung otomatis ditandai. Kamu bisa menambah doa khusus tiap bulan kapan saja lewat Supabase.
          </Typography>
        </Box>
        <HijriMonthsGrid />
      </Stack>
    </Stack>
  );
}
