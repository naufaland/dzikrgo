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
import { ArrowRight, SunMedium } from "lucide-react";
import type { PrayerCollection } from "@/types/prayer";

export function RutinIndexView({ collections }: { collections: PrayerCollection[] }) {
  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Box>
          <Chip
            size="small"
            icon={<SunMedium size={14} />}
            label="Kategori 1 — Prioritas Utama"
            color="primary"
            variant="outlined"
          />
        </Box>
        <Typography variant="h4" component="h1" sx={{ fontSize: { xs: "1.6rem", sm: "2rem" } }}>
          Dzikir Rutin Harian
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 640 }}>
          Rangkaian dzikir berurutan sesuai sunnah lengkap dengan jumlah pengulangan dan tombol hitung otomatis yang tersimpan per hari.
        </Typography>
      </Stack>

      <Grid container spacing={2.5}>
        {collections.map((col, idx) => (
          <Grid key={col.slug} size={{ xs: 12, sm: 6 }}>
            <Card
              sx={{
                height: "100%",
                transition: "border-color 150ms ease",
                "&:hover": { borderColor: "primary.main" },
              }}
            >
              <CardActionArea
                component={Link}
                href={`/rutin/${col.slug}`}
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
                    <Box
                      sx={(theme) => ({
                        width: 30,
                        height: 30,
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        color: "primary.main",
                        bgcolor: "rgba(15, 93, 78, 0.1)",
                        ...theme.applyStyles("dark", {
                          bgcolor: "rgba(52, 211, 153, 0.16)",
                        }),
                      })}
                    >
                      {idx + 1}
                    </Box>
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
                  </Box>

                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: "primary.main" }}>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      Mulai membaca
                    </Typography>
                    <ArrowRight size={14} />
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
