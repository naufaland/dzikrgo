"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  ArrowRight,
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
import {
  CATEGORY_META,
  getCollectionHref,
  type PrayerCollection,
} from "@/types/prayer";

interface HomeViewProps {
  collections: PrayerCollection[];
}

const ROUTINE_SHORTCUTS = [
  {
    slug: "dzikir-pagi",
    label: "Dzikir Pagi",
    sub: "Subuh – Terbit Matahari",
    icon: Sunrise,
  },
  {
    slug: "dzikir-petang",
    label: "Dzikir Petang",
    sub: "Ashar – Maghrib",
    icon: Sunset,
  },
  {
    slug: "setelah-sholat",
    label: "Setelah Shalat",
    sub: "Istighfar, 33x & Ayat Kursi",
    icon: Sparkles,
  },
  {
    slug: "sebelum-tidur",
    label: "Sebelum Tidur",
    sub: "3 Qul & Dzikir Fatimah",
    icon: MoonStar,
  },
];

const CATEGORY_ICONS = {
  rutin: SunMedium,
  aktivitas: BookOpen,
  situasional: HeartHandshake,
  ibadah_momen: CalendarDays,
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
            sx={{ bgcolor: "background.paper", borderRadius: 3.5 }}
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
                      sx={{ px: 2, py: 0.5, borderRadius: 2 }}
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
          color="primary"
          startIcon={<CircleDot size={18} />}
          sx={(theme) => ({
            px: 2.5,
            py: 1.1,
            whiteSpace: "nowrap",
            bgcolor: "rgba(15, 93, 78, 0.08)",
            borderColor: "rgba(15, 93, 78, 0.3)",
            "&:hover": {
              bgcolor: "primary.main",
              color: "primary.contrastText",
            },
            ...theme.applyStyles("dark", {
              bgcolor: "rgba(52, 211, 153, 0.14)",
              borderColor: "rgba(52, 211, 153, 0.3)",
            }),
          })}
        >
          Buka Tasbih Digital
        </Button>
      </Stack>

      {/* Akses Cepat Dzikir Rutin */}
      <Stack spacing={2}>
        <Stack
          direction="row"
          spacing={2}
          sx={{ justifyContent: "space-between", alignItems: "flex-end" }}
        >
          <Box>
            <Typography variant="h6">Dzikir Rutin Harian</Typography>
            <Typography variant="caption" color="text.secondary">
              Dilengkapi penghitung tap otomatis yang tersimpan per hari di perangkatmu.
            </Typography>
          </Box>
          <Button
            component={Link}
            href="/rutin"
            size="small"
            endIcon={<ArrowRight size={14} />}
            sx={{ flexShrink: 0 }}
          >
            Lihat semua
          </Button>
        </Stack>

        <Grid container spacing={2}>
          {ROUTINE_SHORTCUTS.map(({ slug, label, sub, icon: Icon }) => (
            <Grid key={slug} size={{ xs: 6, md: 3 }}>
              <Card
                sx={{
                  height: "100%",
                  transition: "border-color 150ms ease",
                  "&:hover": { borderColor: "primary.main" },
                }}
              >
                <CardActionArea
                  component={Link}
                  href={`/rutin/${slug}`}
                  sx={{ height: "100%", display: "flex", alignItems: "stretch" }}
                >
                  <CardContent
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={(theme) => ({
                        width: 40,
                        height: 40,
                        borderRadius: 2.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "primary.main",
                        bgcolor: "rgba(15, 93, 78, 0.1)",
                        ...theme.applyStyles("dark", {
                          bgcolor: "rgba(52, 211, 153, 0.16)",
                        }),
                      })}
                    >
                      <Icon size={20} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {label}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {sub}
                      </Typography>
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Stack>

      {/* 4 Kategori Utama */}
      <Stack spacing={2}>
        <Box>
          <Typography variant="h6">Jelajahi 4 Kategori Utama</Typography>
          <Typography variant="caption" color="text.secondary">
            Disusun rapi mengacu pada kitab Hisnul Muslim dan kebutuhan ibadah harian.
          </Typography>
        </Box>

        <Grid container spacing={2.5}>
          {(
            ["rutin", "aktivitas", "situasional", "ibadah_momen"] as const
          ).map((catKey, idx) => {
            const meta = CATEGORY_META[catKey];
            const Icon = CATEGORY_ICONS[catKey];
            const items = grouped[catKey];

            return (
              <Grid key={catKey} size={{ xs: 12, md: 6 }}>
                <Card sx={{ height: "100%" }}>
                  <CardContent sx={{ p: 2.75 }}>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                      <Box
                        sx={(theme) => ({
                          width: 42,
                          height: 42,
                          borderRadius: 2.5,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "primary.main",
                          flexShrink: 0,
                          bgcolor: "rgba(15, 93, 78, 0.1)",
                          ...theme.applyStyles("dark", {
                            bgcolor: "rgba(52, 211, 153, 0.16)",
                          }),
                        })}
                      >
                        <Icon size={20} />
                      </Box>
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
