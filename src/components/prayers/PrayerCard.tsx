"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import {
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Info,
  RotateCcw,
} from "lucide-react";
import type { PrayerItem } from "@/types/prayer";
import { usePreferences, type ArabicFontSize } from "@/hooks/usePreferences";

interface PrayerCardProps {
  prayer: PrayerItem;
  index?: number;
  collectionLabel?: string;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
  enableCounter?: boolean;
  currentCount?: number;
  onIncrement?: () => void;
  onResetCounter?: () => void;
}

const ARABIC_FONT_SIZE: Record<ArabicFontSize, { xs: string; sm: string; lh: number }> = {
  sm: { xs: "1.5rem", sm: "1.65rem", lh: 2.2 },
  md: { xs: "1.8rem", sm: "2rem", lh: 2.3 },
  lg: { xs: "2.05rem", sm: "2.35rem", lh: 2.35 },
  xl: { xs: "2.35rem", sm: "2.7rem", lh: 2.4 },
};

export function PrayerCard({
  prayer,
  index,
  collectionLabel,
  bookmarked,
  onToggleBookmark,
  enableCounter = false,
  currentCount = 0,
  onIncrement,
  onResetCounter,
}: PrayerCardProps) {
  const { prefs } = usePreferences();
  const [copied, setCopied] = useState(false);

  const showInteractiveCounter = enableCounter || prayer.repeatCount > 1;
  const isComplete =
    showInteractiveCounter && currentCount >= prayer.repeatCount;
  const progressPercent = Math.min(
    100,
    Math.round((currentCount / Math.max(1, prayer.repeatCount)) * 100)
  );
  const arabicMetrics = ARABIC_FONT_SIZE[prefs.arabicSize];

  const handleCopy = async () => {
    const text = [
      prayer.title,
      "",
      prayer.arabic,
      "",
      prayer.transliteration,
      "",
      `"${prayer.translation}"`,
      prayer.reference ? `(${prayer.reference})` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Abaikan jika clipboard diblokir browser
    }
  };

  return (
    <>
      <Card
        sx={(theme) => ({
          borderColor: isComplete ? "primary.main" : "divider",
          boxShadow: isComplete
            ? "0 0 0 1px rgba(15, 93, 78, 0.35)"
            : "none",
          transition: "border-color 180ms ease, box-shadow 180ms ease",
          ...theme.applyStyles("dark", {
            boxShadow: isComplete
              ? "0 0 0 1px rgba(52, 211, 153, 0.4)"
              : "none",
          }),
        })}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 3 }, "&:last-child": { pb: { xs: 2.5, sm: 3 } } }}>
          {/* Header Kartu */}
          <Stack
            direction="row"
            spacing={2}
            sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
          >
            <Stack spacing={0.75}>
              <Stack
                direction="row"
                spacing={0.75}
                useFlexGap
                sx={{ flexWrap: "wrap", alignItems: "center" }}
              >
                {typeof index === "number" && (
                  <Chip
                    label={index + 1}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{ height: 24, minWidth: 28, fontWeight: 700 }}
                  />
                )}
                {collectionLabel && (
                  <Chip
                    label={collectionLabel}
                    size="small"
                    sx={{ height: 24, fontSize: "0.72rem" }}
                  />
                )}
                {prayer.repeatCount > 1 && (
                  <Chip
                    label={`Dibaca ${prayer.repeatCount}x`}
                    size="small"
                    color="secondary"
                    variant="outlined"
                    sx={{ height: 24, fontSize: "0.72rem" }}
                  />
                )}
                {isComplete && (
                  <Chip
                    icon={<CheckCircle2 size={14} />}
                    label="Selesai"
                    size="small"
                    color="primary"
                    sx={{ height: 24, fontSize: "0.72rem" }}
                  />
                )}
              </Stack>

              <Typography variant="h6" component="h2" sx={{ fontSize: { xs: "1.02rem", sm: "1.125rem" } }}>
                {prayer.title}
              </Typography>
            </Stack>

            <Stack direction="row" spacing={0.75} sx={{ flexShrink: 0 }}>
              <Tooltip title="Salin doa">
                <IconButton
                  size="small"
                  onClick={handleCopy}
                  aria-label={`Salin ${prayer.title}`}
                  sx={{
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 2.5,
                    width: 36,
                    height: 36,
                  }}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </IconButton>
              </Tooltip>

              <Tooltip title={bookmarked ? "Hapus bookmark" : "Simpan ke bookmark"}>
                <IconButton
                  size="small"
                  onClick={() => onToggleBookmark(prayer.slug)}
                  aria-label={
                    bookmarked
                      ? `Hapus bookmark ${prayer.title}`
                      : `Bookmark ${prayer.title}`
                  }
                  color={bookmarked ? "secondary" : "default"}
                  sx={(theme) => ({
                    border: 1,
                    borderColor: bookmarked ? "secondary.main" : "divider",
                    bgcolor: bookmarked ? "rgba(169, 124, 47, 0.12)" : "transparent",
                    borderRadius: 2.5,
                    width: 36,
                    height: 36,
                    ...theme.applyStyles("dark", {
                      bgcolor: bookmarked ? "rgba(223, 179, 98, 0.16)" : "transparent",
                    }),
                  })}
                >
                  <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>

          {/* Kotak Teks Arab */}
          <Box
            sx={(theme) => ({
              mt: 2.5,
              px: { xs: 2, sm: 3 },
              py: 2.5,
              borderRadius: 3.5,
              bgcolor: "#f4f1ea",
              ...theme.applyStyles("dark", {
                bgcolor: "rgba(255, 255, 255, 0.04)",
              }),
            })}
          >
            <Typography
              className="font-arabic"
              sx={{
                whiteSpace: "pre-line",
                textAlign: "right",
                fontSize: { xs: arabicMetrics.xs, sm: arabicMetrics.sm },
                lineHeight: arabicMetrics.lh,
                color: "text.primary",
              }}
            >
              {prayer.arabic}
            </Typography>
          </Box>

          {/* Transliterasi Latin */}
          {prefs.showTransliteration && (
            <Typography
              variant="body2"
              sx={{
                mt: 2,
                fontStyle: "italic",
                color: "primary.main",
                lineHeight: 1.7,
              }}
            >
              {prayer.transliteration}
            </Typography>
          )}

          {/* Terjemahan Indonesia */}
          {prefs.showTranslation && (
            <Typography
              variant="body2"
              sx={{
                mt: 1.25,
                color: "text.primary",
                opacity: 0.88,
                lineHeight: 1.7,
              }}
            >
              &ldquo;{prayer.translation}&rdquo;
            </Typography>
          )}

          {/* Dalil & Catatan */}
          {(prayer.reference || prayer.notes) && (
            <>
              <Divider sx={{ my: 2 }} />
              <Stack spacing={0.75}>
                {prayer.reference && (
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Rujukan: {prayer.reference}
                  </Typography>
                )}
                {prayer.notes && (
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "flex-start" }}>
                    <Box sx={{ mt: "2px", color: "primary.main", flexShrink: 0 }}>
                      <Info size={14} />
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {prayer.notes}
                    </Typography>
                  </Stack>
                )}
              </Stack>
            </>
          )}

          {/* Counter Interaktif */}
          {showInteractiveCounter && onIncrement && (
            <>
              <Divider sx={{ my: 2 }} />
              <Stack
                direction="row"
                useFlexGap
                spacing={2}
                sx={{
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center", flex: 1, minWidth: 160 }}
                >
                  <LinearProgress
                    variant="determinate"
                    value={progressPercent}
                    color={isComplete ? "secondary" : "primary"}
                    sx={{ flex: 1, height: 8, borderRadius: 4 }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 700,
                      minWidth: 52,
                      textAlign: "right",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {currentCount} / {prayer.repeatCount}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={1}>
                  {currentCount > 0 && onResetCounter && (
                    <Tooltip title="Reset hitungan">
                      <IconButton
                        size="small"
                        onClick={onResetCounter}
                        aria-label={`Reset hitungan ${prayer.title}`}
                        sx={{
                          border: 1,
                          borderColor: "divider",
                          borderRadius: 2.5,
                          width: 38,
                          height: 38,
                        }}
                      >
                        <RotateCcw size={16} />
                      </IconButton>
                    </Tooltip>
                  )}

                  <Button
                    variant={isComplete ? "outlined" : "contained"}
                    color="primary"
                    onClick={onIncrement}
                    startIcon={isComplete ? <CheckCircle2 size={16} /> : undefined}
                    sx={{ minWidth: 112 }}
                  >
                    {isComplete ? "Tercapai" : "Tap +1"}
                  </Button>
                </Stack>
              </Stack>
            </>
          )}
        </CardContent>
      </Card>

      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={() => setCopied(false)}
        message={`"${prayer.title}" berhasil disalin`}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </>
  );
}
