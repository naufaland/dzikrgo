"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { HijriBanner } from "@/components/hijri/HijriBanner";
import {
  AppIcon,
  CategoryShowcaseCard,
  IconLauncherGrid,
  SectionHeader,
  type IconLauncherItem,
} from "@/components/ui";
import type { AppIconName } from "@/theme/icons";
import { RADII, type BadgeTone } from "@/theme/tokens";
import {
  getCollectionHref,
  type PrayerCategory,
  type PrayerCollection,
} from "@/types/prayer";

interface HomeViewProps {
  collections: PrayerCollection[];
  prayerCountByCategory: Record<PrayerCategory, number>;
}

const ROUTINE_SHORTCUTS: IconLauncherItem[] = [
  {
    id: "dzikir-pagi",
    href: "/rutin/dzikir-pagi",
    label: "Dzikir Pagi",
    icon: "sunrise",
    tone: "amber",
  },
  {
    id: "dzikir-petang",
    href: "/rutin/dzikir-petang",
    label: "Dzikir Petang",
    icon: "sunset",
    tone: "coral",
  },
  {
    id: "setelah-sholat",
    href: "/rutin/setelah-sholat",
    label: "Setelah Shalat",
    icon: "sparkles",
    tone: "primary",
  },
  {
    id: "sebelum-tidur",
    href: "/rutin/sebelum-tidur",
    label: "Sebelum Tidur",
    icon: "moonSleep",
    tone: "indigo",
  },
  {
    id: "kalimat-thayyibah",
    href: "/rutin/kalimat-thayyibah",
    label: "Harian Pendek",
    icon: "sun",
    tone: "gold",
  },
];

interface DirectoryCategoryConfig {
  key: "aktivitas" | "situasional" | "ibadah_momen";
  title: string;
  description: string;
  icon: AppIconName;
  tone: BadgeTone;
  href: string;
  fullWidth?: boolean;
}

const DIRECTORY_CATEGORIES: DirectoryCategoryConfig[] = [
  {
    key: "aktivitas",
    title: "Aktivitas Sehari-hari",
    description: "Doa harian dari bangun tidur, wudhu, makan, hingga perjalanan.",
    icon: "book",
    tone: "sky",
    href: "/doa?category=aktivitas",
  },
  {
    key: "situasional",
    title: "Kondisi Hati & Situasional",
    description: "Saat gelisah, sakit, turun hujan, atau memohon kebaikan keluarga.",
    icon: "heart",
    tone: "coral",
    href: "/doa?category=situasional",
  },
  {
    key: "ibadah_momen",
    title: "Ibadah Khusus & Momen Hijriah",
    description: "Doa shalat sunnah, bulan Rajab, Ramadan, Hari Arafah, dan hari raya.",
    icon: "calendar",
    tone: "gold",
    href: "/momen",
    fullWidth: true,
  },
];

export function HomeView({
  collections,
  prayerCountByCategory,
}: HomeViewProps) {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");

  const grouped = {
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
                    <AppIcon name="search" size={24} />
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
            <Box
              component="span"
              sx={{ display: "inline-flex", color: "primary.main" }}
            >
              <AppIcon name="tasbih" size={20} />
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

      {/* Akses Cepat Dzikir Rutin — Grid 1x5 gaya app launcher */}
      <Stack spacing={2}>
        <SectionHeader
          title="Dzikir Rutin Harian"
          actionHref="/rutin"
          actionLabel="Detail"
        />

        <IconLauncherGrid items={ROUTINE_SHORTCUTS} columns={5} />
      </Stack>

      {/* Kumpulan Doa Berdasarkan Kebutuhan */}
      <Stack spacing={2}>
        <SectionHeader
          title="Kumpulan Doa"
          actionHref="/doa"
          actionLabel="Semua doa"
        />

        <Grid container spacing={2.25}>
          {DIRECTORY_CATEGORIES.map((cat) => {
            const catCollections = grouped[cat.key];
            const prayerCount = prayerCountByCategory[cat.key] ?? 0;
            return (
              <Grid
                key={cat.key}
                size={{ xs: 12, md: cat.fullWidth ? 12 : 6 }}
              >
                <CategoryShowcaseCard
                  title={cat.title}
                  description={cat.description}
                  metaLabel={`${catCollections.length} topik · ${prayerCount} doa`}
                  icon={cat.icon}
                  tone={cat.tone}
                  href={cat.href}
                  items={catCollections.map((col) => ({
                    id: col.slug,
                    label: col.title,
                    href: getCollectionHref(col),
                  }))}
                />
              </Grid>
            );
          })}
        </Grid>
      </Stack>
    </Stack>
  );
}
