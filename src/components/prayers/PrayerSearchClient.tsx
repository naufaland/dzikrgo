"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import type { SearchablePrayer } from "@/lib/prayers";
import { CATEGORY_META, type PrayerCategory } from "@/types/prayer";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useCollectionProgress } from "@/hooks/usePrayerProgress";
import { AppIcon, EmptyState } from "@/components/ui";
import { CARD_SHADOW, COLORS, RADII } from "@/theme/tokens";
import { ReaderControls } from "./ReaderControls";
import { PrayerCard } from "./PrayerCard";

type FilterValue = PrayerCategory | "all" | "bookmarks";

interface PrayerSearchClientProps {
  prayers: SearchablePrayer[];
  initialQuery?: string;
  initialCategory?: FilterValue;
}

const CATEGORY_ORDER: PrayerCategory[] = [
  "aktivitas",
  "situasional",
  "rutin",
  "ibadah_momen",
];

function SearchPrayerCardWithCounter({
  prayer,
  bookmarked,
  onToggleBookmark,
}: {
  prayer: SearchablePrayer;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
}) {
  const { counts, increment, resetOne } = useCollectionProgress(
    prayer.collectionSlug
  );

  return (
    <PrayerCard
      prayer={prayer}
      collectionLabel={prayer.collectionTitle}
      bookmarked={bookmarked}
      onToggleBookmark={onToggleBookmark}
      currentCount={counts[prayer.slug] ?? 0}
      onIncrement={() => increment(prayer.slug, prayer.repeatCount)}
      onResetCounter={() => resetOne(prayer.slug)}
    />
  );
}

export function PrayerSearchClient({
  prayers,
  initialQuery = "",
  initialCategory = "all",
}: PrayerSearchClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<FilterValue>(initialCategory);
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  const categoryCounts = useMemo(() => {
    const counts: Record<PrayerCategory, number> = {
      rutin: 0,
      aktivitas: 0,
      situasional: 0,
      ibadah_momen: 0,
    };
    for (const p of prayers) {
      counts[p.category] += 1;
    }
    return counts;
  }, [prayers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return prayers.filter((item) => {
      if (filter === "bookmarks" && !bookmarks.includes(item.slug)) {
        return false;
      }
      if (
        filter !== "all" &&
        filter !== "bookmarks" &&
        item.category !== filter
      ) {
        return false;
      }

      if (!q) return true;

      const haystack = [
        item.title,
        item.collectionTitle,
        item.transliteration,
        item.translation,
        item.reference,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [prayers, query, filter, bookmarks]);

  const filterOptions: {
    value: FilterValue;
    label: string;
    count: number;
    accent?: "secondary";
  }[] = [
    { value: "all", label: "Semua", count: prayers.length },
    ...CATEGORY_ORDER.map((cat) => ({
      value: cat as FilterValue,
      label: CATEGORY_META[cat].shortTitle,
      count: categoryCounts[cat],
    })),
    {
      value: "bookmarks",
      label: "Tersimpan",
      count: bookmarks.length,
      accent: "secondary",
    },
  ];

  return (
    <Stack spacing={2.25}>
      <Paper
        variant="outlined"
        sx={(theme) => ({
          p: { xs: 1.75, sm: 2.25 },
          borderRadius: RADII.xxl,
          borderColor: "divider",
          bgcolor: "background.paper",
          boxShadow: CARD_SHADOW.light,
          ...theme.applyStyles("dark", {
            boxShadow: CARD_SHADOW.dark,
          }),
        })}
      >
        <Stack spacing={1.75}>
          <TextField
            fullWidth
            size="small"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari doa... contoh: hujan, gelisah, tidur, rajab, orang tua"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <AppIcon name="search" size={24} />
                  </InputAdornment>
                ),
                endAdornment: query ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setQuery("")}
                      aria-label="Hapus pencarian"
                    >
                      <AppIcon name="close" size={17} />
                    </IconButton>
                  </InputAdornment>
                ) : undefined,
              },
            }}
          />

          {/* Satu baris filter rapi (scroll horizontal mulus di layar kecil) */}
          <Box
            role="tablist"
            aria-label="Filter kategori doa"
            sx={{
              display: "flex",
              gap: 1,
              overflowX: "auto",
              pb: 0.25,
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" },
            }}
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.value;
              const isSecondary = opt.accent === "secondary";

              return (
                <ButtonBase
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.value)}
                  sx={(theme) => ({
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.65,
                    px: 1.5,
                    py: 0.7,
                    borderRadius: "999px",
                    flexShrink: 0,
                    fontSize: "0.78rem",
                    fontWeight: active ? 700 : 600,
                    border: "1px solid",
                    borderColor: active
                      ? isSecondary
                        ? "secondary.main"
                        : "primary.main"
                      : "divider",
                    bgcolor: active
                      ? isSecondary
                        ? "secondary.main"
                        : "primary.main"
                      : COLORS.light.bgArabicBox,
                    color: active
                      ? isSecondary
                        ? "secondary.contrastText"
                        : "primary.contrastText"
                      : "text.secondary",
                    transition:
                      "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
                    "&:hover": {
                      borderColor: isSecondary ? "secondary.main" : "primary.main",
                      color: active
                        ? isSecondary
                          ? "secondary.contrastText"
                          : "primary.contrastText"
                        : "text.primary",
                    },
                    ...theme.applyStyles("dark", {
                      bgcolor: active
                        ? isSecondary
                          ? "secondary.main"
                          : "primary.main"
                        : COLORS.dark.bgArabicBox,
                    }),
                  })}
                >
                  {isSecondary && <AppIcon name="bookmark" size={14} />}
                  <span>{opt.label}</span>
                  <Box
                    component="span"
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      opacity: active ? 0.9 : 0.7,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {opt.count}
                  </Box>
                </ButtonBase>
              );
            })}
          </Box>
        </Stack>
      </Paper>

      <ReaderControls />

      <Typography variant="caption" color="text.secondary">
        Menampilkan <strong>{filtered.length}</strong> bacaan doa &amp; dzikir
      </Typography>

      {filtered.length === 0 ? (
        <EmptyState
          title={
            filter === "bookmarks"
              ? "Belum ada doa yang disimpan ke bookmark."
              : `Doa untuk "${query}" belum ditemukan.`
          }
          description={
            filter === "bookmarks"
              ? "Tekan ikon bookmark pada kartu doa mana saja untuk menyimpannya di perangkat ini."
              : "Coba kata kunci lain seperti hujan, sedih, makan, atau rajab."
          }
        />
      ) : (
        <Stack spacing={2}>
          {filtered.map((prayer) =>
            prayer.repeatCount > 1 ? (
              <SearchPrayerCardWithCounter
                key={prayer.slug}
                prayer={prayer}
                bookmarked={isBookmarked(prayer.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ) : (
              <PrayerCard
                key={prayer.slug}
                prayer={prayer}
                collectionLabel={prayer.collectionTitle}
                bookmarked={isBookmarked(prayer.slug)}
                onToggleBookmark={toggleBookmark}
              />
            )
          )}
        </Stack>
      )}
    </Stack>
  );
}
