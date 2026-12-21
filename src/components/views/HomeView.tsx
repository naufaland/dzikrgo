"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  BookOpen,
  CalendarDays,
  CircleDot,
  HeartHandshake,
  MoonStar,
  Search,
  Sparkles,
  SunMedium,
  Sunrise,
  Sunset,
} from "lucide-react";
import { HijriBanner } from "@/components/hijri/HijriBanner";
import { ActionCard, IconBadge, SectionHeader } from "@/components/ui";
import { RADII, type BadgeTone } from "@/theme/tokens";
import {
  CATEGORY_META,
  getCollectionHref,
  type PrayerCollection,
} from "@/types/prayer";

interface HomeViewProps {
  collections: PrayerCollection[];
}

const ROUTINE_SHORTCUTS: {
  slug: string;
  label: string;
  sub: string;
  icon: typeof Sunrise;
  tone: BadgeTone;
}[] = [
  {
    slug: "dzikir-pagi",
    label: "Dzikir Pagi",
    sub: "Subuh – Terbit Matahari",
    icon: Sunrise,
    tone: "amber",
  },
  {
    slug: "dzikir-petang",
    label: "Dzikir Petang",
    sub: "Ashar – Maghrib",
    icon: Sunset,
    tone: "coral",
  },
  {
    slug: "setelah-sholat",
    label: "Setelah Shalat",
    sub: "Istighfar, 33x & Ayat Kursi",
    icon: Sparkles,
    tone: "primary",
  },
  {
    slug: "sebelum-tidur",
    label: "Sebelum Tidur",
    sub: "3 Qul & Dzikir Fatimah",
    icon: MoonStar,
    tone: "indigo",
  },
];

const CATEGORY_STYLE = {
  rutin: { icon: SunMedium, tone: "primary" as BadgeTone },
  aktivitas: { icon: BookOpen, tone: "sky" as BadgeTone },
  situasional: { icon: HeartHandshake, tone: "coral" as BadgeTone },
  ibadah_momen: { icon: CalendarDays, tone: "gold" as BadgeTone },
};

export function HomeView({ collections }: HomeViewProps) {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");

  const grouped = {
    rutin: collections.filter((c) => c.category === "rutin"),
    aktivitas: collections.filter((c) => c.category === "aktivitas"),
    situasional: collections.filter((c) => c.category === "situasional"),
    ibadah_momen: collections.filter((c) => c.category === "ibadah_momen"),
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    router.push(q ? `/doa?q=${encodeURIComponent(q)}` : "/doa");
  };

  return (
    <Stack spacing={4}>
      <HijriBanner />

      {/* Search Cepat + Shortcut Tasbih */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <Box
          component="form"
          onSubmit={handleSearch}
          sx={{ flex: 1, display: "flex", gap: 1 }}
        >
          <TextField
            fullWidth
            size="small"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Cari cepat doa... (rajab, hujan, gelisah, tidur, safar)"
            sx={{ bgcolor: "background.paper", borderRadius: RADII.lg }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={18} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Button
                      type="submit"
                      variant="contained"
                      size="small"
                      sx={{ px: 2, py: 0.5, borderRadius: RADII.sm }}
                    >
                      Cari
                    </Button>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        <Button
          component={Link}
          href="/tasbih"
          variant="outlined"
          color="inherit"
          startIcon={
            <Box component="span" sx={{ display: "inline-flex", color: "primary.main" }}>
              <CircleDot size={18} />
            </Box>
          }
          sx={{
            px: 2.5,
            py: 1.1,
            whiteSpace: "nowrap",
            bgcolor: "background.paper",
            borderColor: "divider",
            color: "text.primary",
            "&:hover": {
              borderColor: "primary.main",
              bgcolor: "background.paper",
            },
          }}
        >
          Buka Tasbih Digital
        </Button>
      </Stack>

      {/* Akses Cepat Dzikir Rutin */}
      <Stack spacing={2}>
        <SectionHeader
          title="Dzikir Rutin Harian"
          subtitle="Dilengkapi penghitung tap otomatis yang tersimpan per hari di perangkatmu."
          actionHref="/rutin"
          actionLabel="Lihat semua"
        />

        <Grid container spacing={2}>
          {ROUTINE_SHORTCUTS.map(({ slug, label, sub, icon: Icon, tone }) => (
            <Grid key={slug} size={{ xs: 6, md: 3 }}>
              <ActionCard href={`/rutin/${slug}`} padding={2.25}>
                <IconBadge size="md" tone={tone}>
                  <Icon size={20} />
                </IconBadge>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {sub}
                  </Typography>
                </Box>
              </ActionCard>
            </Grid>
          ))}
        </Grid>
      </Stack>

      {/* 4 Kategori Utama */}
      <Stack spacing={2}>
        <SectionHeader
          title="Jelajahi 4 Kategori Utama"
          subtitle="Disusun rapi mengacu pada kitab Hisnul Muslim dan kebutuhan ibadah harian."
        />

        <Grid container spacing={2.5}>
          {(
            ["rutin", "aktivitas", "situasional", "ibadah_momen"] as const
          ).map((catKey, idx) => {
            const meta = CATEGORY_META[catKey];
            const { icon: Icon, tone } = CATEGORY_STYLE[catKey];
            const items = grouped[catKey];

            return (
              <Grid key={catKey} size={{ xs: 12, md: 6 }}>
                <Card sx={{ height: "100%" }}>
                  <CardContent sx={{ p: 2.75 }}>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                      <IconBadge size="lg" tone={tone}>
                        <Icon size={20} />
                      </IconBadge>
                      <Box>
                        <Typography
                          variant="caption"
                          color="secondary"
                          sx={{
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: 0.6,
                          }}
                        >
                          Kategori {idx + 1}
                        </Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.25 }}>
                          {meta.title}
                        </Typography>
                      </Box>
                    </Stack>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: "block", mt: 1.5, lineHeight: 1.65 }}
                    >
                      {meta.description}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      useFlexGap
                      sx={{ mt: 2, flexWrap: "wrap" }}
                    >
                      {items.map((col) => {
                        const isRajab = col.slug === "bulan-rajab";
                        return (
                          <Chip
                            key={col.slug}
                            component={Link}
                            href={getCollectionHref(col)}
                            label={col.title}
                            clickable
                            size="small"
                            color={isRajab ? "secondary" : "default"}
                            variant={isRajab ? "filled" : "outlined"}
                            sx={{ textDecoration: "none" }}
                          />
                        );
                      })}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Stack>
    </Stack>
  );
}
