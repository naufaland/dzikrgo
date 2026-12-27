"use client";

import Link from "next/link";
import { useMemo } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { getHijriDate, getHijriMonthMeta } from "@/lib/hijri";
import { useHydrated } from "@/lib/storage";
import { AppIcon } from "@/components/ui";
import { COLORS, RADII } from "@/theme/tokens";

function formatGregorianId(date: Date): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return "";
  }
}

export function HijriBanner() {
  const hydrated = useHydrated();

  const dateInfo = useMemo(() => {
    if (!hydrated) return null;
    const now = new Date();
    return {
      hijri: getHijriDate(now),
      gregorian: formatGregorianId(now),
    };
  }, [hydrated]);

  const monthMeta = getHijriMonthMeta(dateInfo?.hijri.month ?? 7);
  const targetSlug = monthMeta.collectionSlug;

  return (
    <Paper
      elevation={0}
      sx={(theme) => ({
        position: "relative",
        overflow: "hidden",
        borderRadius: RADII.xl,
        p: { xs: 2.75, sm: 3.75 },
        color: "#ffffff",
        border: `1px solid ${COLORS.light.bannerBorder}`,
        background: COLORS.light.bannerGradient,
        ...theme.applyStyles("dark", {
          border: `1px solid ${COLORS.dark.bannerBorder}`,
          background: COLORS.dark.bannerGradient,
        }),
      })}
    >
      {/* Garis aksen emas tipis di sisi atas */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: COLORS.goldAccent.topLine,
        }}
      />

      {/* Ornamen geometris bintang delapan Islami halus di sisi kanan */}
      <Box
        aria-hidden="true"
        sx={{
          pointerEvents: "none",
          position: "absolute",
          right: { xs: -45, sm: 16 },
          top: "50%",
          transform: "translateY(-50%)",
          width: { xs: 200, sm: 230 },
          height: { xs: 200, sm: 230 },
          opacity: 0.1,
        }}
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="40" width="120" height="120" stroke="white" strokeWidth="2" />
          <rect
            x="40"
            y="40"
            width="120"
            height="120"
            transform="rotate(45 100 100)"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="100" cy="100" r="46" stroke={COLORS.dark.secondary} strokeWidth="1.5" />
          <circle cx="100" cy="100" r="82" stroke="white" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
      </Box>

      <Stack spacing={1.5} sx={{ position: "relative", maxWidth: 620 }}>
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Stack
            direction="row"
            spacing={0.75}
            sx={{
              alignItems: "center",
              color: COLORS.goldAccent.text,
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <AppIcon name="moonStars" size={16} />
            <span>Kalender Hijriah Hari Ini</span>
          </Stack>

          {monthMeta.isSacredMonth && (
            <Chip
              size="small"
              label="Bulan Haram"
              sx={{
                height: 22,
                fontSize: "0.7rem",
                borderRadius: "6px",
                bgcolor: COLORS.goldAccent.badgeBg,
                color: COLORS.goldAccent.badgeText,
                border: `1px solid ${COLORS.goldAccent.badgeBorder}`,
              }}
            />
          )}
        </Stack>

        <Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontSize: { xs: "1.65rem", sm: "2.1rem" },
              fontWeight: 800,
              lineHeight: 1.2,
              color: "#ffffff",
            }}
          >
            {dateInfo ? dateInfo.hijri.formatted : `Bulan ${monthMeta.name}`}
          </Typography>

          {dateInfo?.gregorian && (
            <Stack
              direction="row"
              spacing={0.75}
              sx={{
                mt: 0.6,
                alignItems: "center",
                color: "rgba(255,255,255,0.74)",
              }}
            >
              <AppIcon name="calendar" size={15} />
              <Typography variant="caption" sx={{ fontSize: "0.8rem" }}>
                {dateInfo.gregorian}
              </Typography>
            </Stack>
          )}
        </Box>

        <Typography
          variant="body2"
          sx={{
            maxWidth: 540,
            color: "rgba(255,255,255,0.88)",
            lineHeight: 1.65,
            fontSize: { xs: "0.875rem", sm: "0.94rem" },
          }}
        >
          <strong>Bulan {monthMeta.name}:</strong> {monthMeta.highlightNote}
        </Typography>

        <Stack
          direction="row"
          spacing={1.25}
          useFlexGap
          sx={{ pt: 0.5, flexWrap: "wrap" }}
        >
          {targetSlug && monthMeta.ctaLabel ? (
            <Button
              component={Link}
              href={`/momen/${targetSlug}`}
              variant="contained"
              endIcon={<AppIcon name="arrowRight" size={17} />}
              sx={(theme) => ({
                borderRadius: RADII.md,
                px: 2.25,
                py: 1,
                bgcolor: "#ffffff",
                color: COLORS.light.primaryDark,
                fontWeight: 700,
                "&:hover": { bgcolor: "#fef9ef" },
                ...theme.applyStyles("dark", {
                  bgcolor: COLORS.dark.primary,
                  color: COLORS.dark.primaryContrast,
                  "&:hover": { bgcolor: COLORS.dark.primaryLight },
                }),
              })}
            >
              {monthMeta.ctaLabel}
            </Button>
          ) : (
            <Button
              component={Link}
              href="/rutin"
              variant="contained"
              endIcon={<AppIcon name="arrowRight" size={17} />}
              sx={(theme) => ({
                borderRadius: RADII.md,
                px: 2.25,
                py: 1,
                bgcolor: "#ffffff",
                color: COLORS.light.primaryDark,
                fontWeight: 700,
                "&:hover": { bgcolor: "#fef9ef" },
                ...theme.applyStyles("dark", {
                  bgcolor: COLORS.dark.primary,
                  color: COLORS.dark.primaryContrast,
                  "&:hover": { bgcolor: COLORS.dark.primaryLight },
                }),
              })}
            >
              Dzikir Rutin Harian
            </Button>
          )}

          <Button
            component={Link}
            href="/momen"
            variant="outlined"
            sx={{
              borderRadius: RADII.md,
              borderColor: "rgba(255,255,255,0.32)",
              color: "#ffffff",
              bgcolor: "rgba(255,255,255,0.08)",
              "&:hover": {
                borderColor: "rgba(255,255,255,0.55)",
                bgcolor: "rgba(255,255,255,0.16)",
              },
            }}
          >
            Lihat 12 Bulan
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
