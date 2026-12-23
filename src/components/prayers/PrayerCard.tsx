"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import type { PrayerItem } from "@/types/prayer";
import { usePreferences } from "@/hooks/usePreferences";
import { AppIcon, ArabicText } from "@/components/ui";
import { CARD_SHADOW, COLORS, RADII } from "@/theme/tokens";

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
      <Paper
        component="article"
        variant="outlined"
        sx={(theme) => ({
          p: { xs: 2.25, sm: 3 },
          borderRadius: RADII.xxl,
          bgcolor: "background.paper",
          borderColor: isComplete ? "primary.main" : "divider",
          boxShadow: isComplete
            ? `0 0 0 1px ${COLORS.light.primaryBorder}, ${CARD_SHADOW.light}`
            : CARD_SHADOW.light,
          transition: "border-color 180ms ease, box-shadow 180ms ease",
          ...theme.applyStyles("dark", {
            boxShadow: isComplete
              ? `0 0 0 1px ${COLORS.dark.primaryBorder}, ${CARD_SHADOW.dark}`
              : CARD_SHADOW.dark,
          }),
        })}
      >
        <Stack spacing={2.25}>
          {/* Header Minimalis: Nomor/Status + Metadata Ringkas + Aksi */}
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "flex-start", minWidth: 0, flex: 1 }}
            >
              {typeof index === "number" && (
                <Box
                  sx={(theme) => ({
                    width: 30,
                    height: 30,
                    mt: 0.25,
                    borderRadius: "10px",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.78rem",
                    fontWeight: 800,
                    fontVariantNumeric: "tabular-nums",
                    bgcolor: isComplete
                      ? "primary.main"
                      : COLORS.light.primarySoft,
                    color: isComplete
                      ? "primary.contrastText"
                      : "primary.main",
                    ...theme.applyStyles("dark", {
                      bgcolor: isComplete
                        ? "primary.main"
                        : COLORS.dark.primarySoft,
                    }),
                  })}
                >
                  {isComplete ? (
                    <AppIcon name="checkCircle" size={17} />
                  ) : (
                    index + 1
                  )}
                </Box>
              )}

              <Box sx={{ minWidth: 0, flex: 1 }}>
                {(collectionLabel || prayer.repeatCount > 1 || isComplete) && (
                  <Stack
                    direction="row"
                    spacing={0.75}
                    useFlexGap
                    sx={{
                      mb: 0.5,
                      flexWrap: "wrap",
                      alignItems: "center",
                    }}
                  >
                    {collectionLabel && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600, fontSize: "0.74rem" }}
                      >
                        {collectionLabel}
                      </Typography>
                    )}

                    {collectionLabel && prayer.repeatCount > 1 && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ opacity: 0.5 }}
                      >
                        ·
                      </Typography>
                    )}

                    {prayer.repeatCount > 1 && (
                      <Box
                        component="span"
                        sx={(theme) => ({
                          display: "inline-flex",
                          alignItems: "center",
                          px: 1,
                          py: 0.15,
                          borderRadius: "999px",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          bgcolor: COLORS.light.secondarySoft,
                          color: "secondary.main",
                          ...theme.applyStyles("dark", {
                            bgcolor: COLORS.dark.secondarySoft,
                          }),
                        })}
                      >
                        Dibaca {prayer.repeatCount}×
                      </Box>
                    )}

                    {isComplete && typeof index !== "number" && (
                      <Box
                        component="span"
                        sx={(theme) => ({
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.4,
                          px: 1,
                          py: 0.15,
                          borderRadius: "999px",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          bgcolor: COLORS.light.primarySoft,
                          color: "primary.main",
                          ...theme.applyStyles("dark", {
                            bgcolor: COLORS.dark.primarySoft,
                          }),
                        })}
                      >
                        <AppIcon name="checkCircle" size={13} />
                        Selesai
                      </Box>
                    )}
                  </Stack>
                )}

                <Typography
                  variant="h6"
                  component="h2"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "1.02rem", sm: "1.12rem" },
                    lineHeight: 1.35,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {prayer.title}
                </Typography>
              </Box>
            </Stack>

            {/* Aksi Ringan (Ghost Buttons) */}
            <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
              <Tooltip title={copied ? "Tersalin" : "Salin doa"}>
                <IconButton
                  size="small"
                  onClick={handleCopy}
                  aria-label={`Salin ${prayer.title}`}
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: RADII.md,
                    color: copied ? "primary.main" : "text.secondary",
                    "&:hover": {
                      bgcolor: "action.hover",
                      color: "text.primary",
                    },
                  }}
                >
                  <AppIcon name={copied ? "check" : "copy"} size={18} />
                </IconButton>
              </Tooltip>

              <Tooltip
                title={bookmarked ? "Hapus bookmark" : "Simpan ke bookmark"}
              >
                <IconButton
                  size="small"
                  onClick={() => onToggleBookmark(prayer.slug)}
                  aria-label={
                    bookmarked
                      ? `Hapus bookmark ${prayer.title}`
                      : `Bookmark ${prayer.title}`
                  }
                  sx={(theme) => ({
                    width: 34,
                    height: 34,
                    borderRadius: RADII.md,
                    color: bookmarked ? "secondary.main" : "text.secondary",
                    bgcolor: bookmarked
                      ? COLORS.light.secondarySoft
                      : "transparent",
                    "&:hover": {
                      bgcolor: bookmarked
                        ? COLORS.light.secondarySoft
                        : "action.hover",
                      color: bookmarked ? "secondary.main" : "text.primary",
                    },
                    ...theme.applyStyles("dark", {
                      bgcolor: bookmarked
                        ? COLORS.dark.secondarySoft
                        : "transparent",
                    }),
                  })}
                >
                  <AppIcon
                    name={bookmarked ? "bookmarkFilled" : "bookmark"}
                    size={18}
                  />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>

          {/* Bacaan Arab dengan Aksen RTL Minimalis */}
          <ArabicText text={prayer.arabic} size={prefs.arabicSize} framed />

          {/* Transliterasi & Terjemahan */}
          {(prefs.showTransliteration || prefs.showTranslation) && (
            <Stack spacing={1}>
              {prefs.showTransliteration && (
                <Typography
                  variant="body2"
                  sx={{
                    fontStyle: "italic",
                    color: "primary.main",
                    lineHeight: 1.7,
                  }}
                >
                  {prayer.transliteration}
                </Typography>
              )}

              {prefs.showTranslation && (
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.primary",
                    opacity: 0.88,
                    lineHeight: 1.7,
                  }}
                >
                  &ldquo;{prayer.translation}&rdquo;
                </Typography>
              )}
            </Stack>
          )}

          {/* Footer Informatif: Rujukan & Catatan */}
          {(prayer.reference || prayer.notes) && (
            <Stack
              spacing={0.75}
              sx={{
                pt: 1.75,
                borderTop: 1,
                borderColor: "divider",
              }}
            >
              {prayer.reference && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 600, fontSize: "0.75rem" }}
                >
                  Rujukan: {prayer.reference}
                </Typography>
              )}
              {prayer.notes && (
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{ alignItems: "flex-start" }}
                >
                  <Box
                    sx={{ mt: "2px", color: "primary.main", flexShrink: 0 }}
                  >
                    <AppIcon name="info" size={14} />
                  </Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ lineHeight: 1.55, fontSize: "0.75rem" }}
                  >
                    {prayer.notes}
                  </Typography>
                </Stack>
              )}
            </Stack>
          )}

          {/* Counter Bar Terintegrasi */}
          {showInteractiveCounter && onIncrement && (
            <Box
              sx={(theme) => ({
                p: 1.5,
                borderRadius: RADII.lg,
                bgcolor: COLORS.light.bgArabicBox,
                border: "1px solid",
                borderColor: "divider",
                ...theme.applyStyles("dark", {
                  bgcolor: COLORS.dark.bgArabicBox,
                }),
              })}
            >
              <Stack
                direction="row"
                useFlexGap
                spacing={1.75}
                sx={{
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Stack
                  direction="row"
                  spacing={1.25}
                  sx={{ alignItems: "center", flex: 1, minWidth: 150 }}
                >
                  <LinearProgress
                    variant="determinate"
                    value={progressPercent}
                    color={isComplete ? "secondary" : "primary"}
                    sx={{ flex: 1, height: 6, borderRadius: "999px" }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 700,
                      minWidth: 46,
                      textAlign: "right",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {currentCount}/{prayer.repeatCount}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  {currentCount > 0 && onResetCounter && (
                    <Tooltip title="Reset hitungan">
                      <IconButton
                        size="small"
                        onClick={onResetCounter}
                        aria-label={`Reset hitungan ${prayer.title}`}
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "999px",
                          color: "text.secondary",
                          "&:hover": { bgcolor: "action.hover" },
                        }}
                      >
                        <AppIcon name="reset" size={16} />
                      </IconButton>
                    </Tooltip>
                  )}

                  <Button
                    size="small"
                    variant={isComplete ? "outlined" : "contained"}
                    color="primary"
                    onClick={onIncrement}
                    startIcon={
                      isComplete ? (
                        <AppIcon name="checkCircle" size={16} />
                      ) : undefined
                    }
                    sx={{
                      borderRadius: "999px",
                      px: 2.25,
                      py: 0.65,
                      minWidth: 102,
                      fontWeight: 700,
                    }}
                  >
                    {isComplete ? "Tercapai" : "Tap +1"}
                  </Button>
                </Stack>
              </Stack>
            </Box>
          )}
        </Stack>
      </Paper>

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
