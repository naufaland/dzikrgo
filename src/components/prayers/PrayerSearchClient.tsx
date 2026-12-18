"use client";

import { useMemo, useState } from "react";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Bookmark, Search, X } from "lucide-react";
import type { SearchablePrayer } from "@/lib/prayers";
import { CATEGORY_META, type PrayerCategory } from "@/types/prayer";
import { useBookmarks } from "@/hooks/useBookmarks";
import { ReaderControls } from "./ReaderControls";
import { PrayerCard } from "./PrayerCard";

interface PrayerSearchClientProps {
  prayers: SearchablePrayer[];
  initialQuery?: string;
  initialCategory?: PrayerCategory | "all" | "bookmarks";
}

const QUICK_TAGS = [
  "rajab",
  "gelisah",
  "hujan",
  "tidur",
  "sakit",
  "utang",
  "orang tua",
  "safar",
  "ramadan",
];

export function PrayerSearchClient({
  prayers,
  initialQuery = "",
  initialCategory = "all",
}: PrayerSearchClientProps) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<PrayerCategory | "all" | "bookmarks">(
    initialCategory
  );
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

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

  return (
    <Stack spacing={2.5}>
      <Paper
        variant="outlined"
        sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 5, borderColor: "divider" }}
      >
        <Stack spacing={2}>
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
                    <Search size={18} />
                  </InputAdornment>
                ),
                endAdornment: query ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setQuery("")}
                      aria-label="Hapus pencarian"
                    >
                      <X size={16} />
                    </IconButton>
                  </InputAdornment>
                ) : undefined,
              },
            }}
          />

          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            <Chip
              label={`Semua (${prayers.length})`}
              clickable
              color={filter === "all" ? "primary" : "default"}
              variant={filter === "all" ? "filled" : "outlined"}
              onClick={() => setFilter("all")}
            />

            {(Object.keys(CATEGORY_META) as PrayerCategory[]).map((cat) => {
              const count = prayers.filter((p) => p.category === cat).length;
              const active = filter === cat;
              return (
                <Chip
                  key={cat}
                  label={`${CATEGORY_META[cat].shortTitle} (${count})`}
                  clickable
                  color={active ? "primary" : "default"}
                  variant={active ? "filled" : "outlined"}
                  onClick={() => setFilter(cat)}
                />
              );
            })}

            <Chip
              icon={<Bookmark size={14} />}
              label={`Tersimpan (${bookmarks.length})`}
              clickable
              color={filter === "bookmarks" ? "secondary" : "default"}
              variant={filter === "bookmarks" ? "filled" : "outlined"}
              onClick={() => setFilter("bookmarks")}
            />
          </Stack>

          <Stack
            direction="row"
            spacing={0.75}
            useFlexGap
            sx={{ flexWrap: "wrap", alignItems: "center" }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              Cepat cari:
            </Typography>
            {QUICK_TAGS.map((tag) => (
              <Chip
                key={tag}
                size="small"
                label={`#${tag}`}
                clickable
                variant="outlined"
                onClick={() => setQuery(tag)}
                sx={{ height: 24, fontSize: "0.72rem" }}
              />
            ))}
          </Stack>
        </Stack>
      </Paper>

      <ReaderControls />

      <Typography variant="caption" color="text.secondary">
        Menampilkan <strong>{filtered.length}</strong> bacaan doa &amp; dzikir
      </Typography>

      {filtered.length === 0 ? (
        <Paper
          variant="outlined"
          sx={{
            p: 5,
            borderRadius: 5,
            borderStyle: "dashed",
            textAlign: "center",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            {filter === "bookmarks"
              ? "Belum ada doa yang disimpan ke bookmark."
              : `Doa untuk "${query}" belum ditemukan.`}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
            {filter === "bookmarks"
              ? "Tekan ikon bookmark pada kartu doa mana saja untuk menyimpannya di perangkat ini."
              : "Coba kata kunci lain seperti hujan, sedih, makan, atau rajab."}
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {filtered.map((prayer) => (
            <PrayerCard
              key={prayer.slug}
              prayer={prayer}
              collectionLabel={prayer.collectionTitle}
              bookmarked={isBookmarked(prayer.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
}
