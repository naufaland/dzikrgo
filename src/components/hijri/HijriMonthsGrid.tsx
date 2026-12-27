"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { getHijriDate, getHijriMonthMeta, HIJRI_MONTHS } from "@/lib/hijri";
import { useHydrated } from "@/lib/storage";
import { AppIcon } from "@/components/ui";
import { COLORS, GRADIENT_SURFACES, RADII } from "@/theme/tokens";

function padMonth(month: number): string {
  return String(month).padStart(2, "0");
}

export function HijriMonthsGrid() {
  const hydrated = useHydrated();
  const [manualMonth, setManualMonth] = useState<number | null>(null);

  const todayHijri = useMemo(() => {
    if (!hydrated) return null;
    return getHijriDate(new Date());
  }, [hydrated]);

  const currentMonth = todayHijri?.month ?? null;
  const activeMonth = manualMonth ?? currentMonth ?? 7;
  const activeMeta = getHijriMonthMeta(activeMonth);
  const isActiveCurrent = currentMonth !== null && activeMonth === currentMonth;
  const activeHref = activeMeta.collectionSlug
    ? `/momen/${activeMeta.collectionSlug}`
    : null;

  // Tentukan tone kartu sorotan berdasarkan status bulan terpilih
  const spotlightSurface = isActiveCurrent
    ? GRADIENT_SURFACES.emerald
    : activeMeta.isSacredMonth
      ? GRADIENT_SURFACES.amber
      : GRADIENT_SURFACES.teal;

  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 1.75, sm: 2.5 },
        borderRadius: RADII.xxl,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Stack spacing={2.25}>
        {/* Kartu Sorotan Bulan Aktif (Spotlight) */}
        <Box
          sx={(theme) => ({
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            minHeight: { sm: 140 },
            borderRadius: RADII.xl,
            p: { xs: 2.25, sm: 2.75 },
            color: "#ffffff",
            background: spotlightSurface.lightGradient,
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: `${spotlightSurface.lightShadow}, inset 0 1px 0 rgba(255,255,255,0.28)`,
            transition: "background 220ms ease, box-shadow 220ms ease",
            ...theme.applyStyles("dark", {
              background: spotlightSurface.darkGradient,
              border: `1px solid ${spotlightSurface.darkBorder}`,
              boxShadow: `${spotlightSurface.darkShadow}, inset 0 1px 0 rgba(255,255,255,0.08)`,
            }),
          })}
        >
          {/* Aura cahaya lembut menyebar (tanpa lingkaran putih keras di dark mode) */}
          <Box
            aria-hidden="true"
            sx={(theme) => ({
              pointerEvents: "none",
              position: "absolute",
              top: -110,
              right: -70,
              width: 320,
              height: 320,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 68%)",
              ...theme.applyStyles("dark", {
                background: `radial-gradient(circle, ${spotlightSurface.darkGlow} 0%, rgba(0,0,0,0) 70%)`,
              }),
            })}
          />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              position: "relative",
              width: "100%",
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
            }}
          >
            <Stack
              direction="row"
              spacing={2}
              sx={{ alignItems: "flex-start", flex: 1, minWidth: 0 }}
            >
              {/* Emblem Nomor Bulan */}
              <Box
                sx={(theme) => ({
                  width: { xs: 50, sm: 58 },
                  height: { xs: 50, sm: 58 },
                  borderRadius: "15px",
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(255, 255, 255, 0.16)",
                  border: "1px solid rgba(255, 255, 255, 0.28)",
                  backdropFilter: "blur(8px)",
                  boxShadow: "0 6px 14px rgba(0, 0, 0, 0.14)",
                  ...theme.applyStyles("dark", {
                    bgcolor: "rgba(255, 255, 255, 0.14)",
                    border: "1px solid rgba(255, 255, 255, 0.26)",
                  }),
                })}
              >
                <Typography
                  component="span"
                  sx={{
                    fontWeight: 800,
                    fontSize: { xs: "1.15rem", sm: "1.35rem" },
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                    color: "#ffffff",
                  }}
                >
                  {padMonth(activeMeta.month)}
                </Typography>
                <Typography
                  component="span"
                  sx={{
                    mt: 0.25,
                    fontSize: "0.58rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(255, 255, 255, 0.78)",
                  }}
                >
                  HIJRIAH
                </Typography>
              </Box>

              {/* Info Bulan */}
              <Stack spacing={0.65} sx={{ minWidth: 0, flex: 1 }}>
                <Stack
                  direction="row"
                  spacing={0.75}
                  useFlexGap
                  sx={{ alignItems: "center", flexWrap: "wrap" }}
                >
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: "1.18rem", sm: "1.32rem" },
                      lineHeight: 1.2,
                      color: "#ffffff",
                    }}
                  >
                    Bulan {activeMeta.name}
                  </Typography>

                  {isActiveCurrent && (
                    <Box
                      component="span"
                      sx={(theme) => ({
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.55,
                        px: 1.05,
                        py: 0.25,
                        borderRadius: "999px",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        bgcolor: "#ffffff",
                        color: COLORS.light.primaryDark,
                        ...theme.applyStyles("dark", {
                          bgcolor: "rgba(255, 255, 255, 0.16)",
                          border: "1px solid rgba(255, 255, 255, 0.3)",
                          color: "#ffffff",
                        }),
                      })}
                    >
                      <Box
                        component="span"
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          bgcolor: "currentColor",
                        }}
                      />
                      {todayHijri ? todayHijri.formatted : "Bulan Berjalan"}
                    </Box>
                  )}

                  {activeMeta.isSacredMonth && (
                    <Box
                      component="span"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        px: 1,
                        py: 0.25,
                        borderRadius: "999px",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        bgcolor: COLORS.goldAccent.badgeBg,
                        border: `1px solid ${COLORS.goldAccent.badgeBorder}`,
                        color: COLORS.goldAccent.badgeText,
                      }}
                    >
                      Bulan Haram
                    </Box>
                  )}
                </Stack>

                <Typography
                  variant="body2"
                  sx={{
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                    color: "rgba(255, 255, 255, 0.88)",
                    maxWidth: 500,
                  }}
                >
                  {activeMeta.highlightNote}
                </Typography>
              </Stack>
            </Stack>

            {/* Tombol Buka Doa — hanya tampil jika bulan tersebut memiliki bacaan doa/dzikir terkait */}
            {activeHref && activeMeta.ctaLabel && (
              <Button
                component={Link}
                href={activeHref}
                variant="contained"
                endIcon={<AppIcon name="arrowRight" size={16} />}
                sx={(theme) => ({
                  alignSelf: { xs: "flex-start", sm: "center" },
                  flexShrink: 0,
                  borderRadius: "999px",
                  px: 2.25,
                  py: 0.95,
                  bgcolor: "#ffffff",
                  color: spotlightSurface.ctaColorLight,
                  fontWeight: 700,
                  fontSize: "0.82rem",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.16)",
                  "&:hover": {
                    bgcolor: "#fef9ef",
                  },
                  ...theme.applyStyles("dark", {
                    bgcolor: spotlightSurface.ctaBgDark,
                    color: spotlightSurface.ctaColorDark,
                    "&:hover": {
                      bgcolor: spotlightSurface.ctaBgDark,
                      filter: "brightness(1.06)",
                    },
                  }),
                })}
              >
                {activeMeta.ctaLabel}
              </Button>
            )}
          </Stack>
        </Box>

        {/* Grid 12 Tile Bulan Interaktif (3x4 Mobile, 4x3 Desktop) */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(3, minmax(0, 1fr))",
              sm: "repeat(4, minmax(0, 1fr))",
            },
            gap: { xs: 1, sm: 1.25 },
          }}
        >
          {HIJRI_MONTHS.map((m) => {
            const isSelected = m.month === activeMonth;
            const isCurrent = currentMonth !== null && m.month === currentMonth;
            const useSacredAccent = !isCurrent && m.isSacredMonth;

            return (
              <ButtonBase
                key={m.month}
                type="button"
                onClick={() => setManualMonth(m.month)}
                aria-pressed={isSelected}
                sx={(theme) => ({
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  textAlign: "left",
                  width: "100%",
                  p: { xs: 1.25, sm: 1.5 },
                  minHeight: { xs: 68, sm: 74 },
                  borderRadius: "13px",
                  border: "1px solid",
                  borderColor: isSelected
                    ? useSacredAccent
                      ? "secondary.main"
                      : "primary.main"
                    : "divider",
                  bgcolor: isSelected
                    ? useSacredAccent
                      ? COLORS.light.secondarySoft
                      : COLORS.light.primarySoft
                    : "#ffffff",
                  boxShadow: isSelected
                    ? useSacredAccent
                      ? "0 6px 16px -6px rgba(169, 124, 47, 0.28)"
                      : "0 6px 16px -6px rgba(15, 93, 78, 0.3)"
                    : "0 1px 2px rgba(15, 23, 20, 0.04)",
                  transition:
                    "transform 150ms ease, border-color 150ms ease, background-color 150ms ease, box-shadow 150ms ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    borderColor: useSacredAccent
                      ? "secondary.main"
                      : "primary.main",
                  },
                  "&:active": {
                    transform: "scale(0.98)",
                  },
                  ...theme.applyStyles("dark", {
                    bgcolor: isSelected
                      ? useSacredAccent
                        ? COLORS.dark.secondarySoft
                        : COLORS.dark.primarySoft
                      : COLORS.dark.bgArabicBox,
                    boxShadow: isSelected
                      ? "0 6px 16px -6px rgba(0, 0, 0, 0.5)"
                      : "0 1px 3px rgba(0, 0, 0, 0.26)",
                  }),
                })}
              >
                {/* Baris Atas: Nomor Bulan + Titik Status */}
                <Stack
                  direction="row"
                  sx={{
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontSize: "0.72rem",
                      fontWeight: 800,
                      fontVariantNumeric: "tabular-nums",
                      color: isSelected
                        ? useSacredAccent
                          ? "secondary.main"
                          : "primary.main"
                        : "text.secondary",
                    }}
                  >
                    {padMonth(m.month)}
                  </Typography>

                  <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                    {m.collectionSlug && (
                      <Box
                        component="span"
                        title="Ada kumpulan doa terkait"
                        sx={{
                          display: "inline-flex",
                          color: "primary.main",
                          opacity: isSelected ? 1 : 0.78,
                        }}
                      >
                        <AppIcon name="book" size={13} />
                      </Box>
                    )}
                    {isCurrent && (
                      <Box
                        component="span"
                        title="Bulan berjalan"
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          bgcolor: "primary.main",
                          boxShadow: "0 0 0 3px rgba(15, 93, 78, 0.18)",
                        }}
                      />
                    )}
                    {m.isSacredMonth && (
                      <Box
                        component="span"
                        title="Bulan Haram"
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          bgcolor: "secondary.main",
                        }}
                      />
                    )}
                  </Stack>
                </Stack>

                {/* Nama Bulan */}
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.75,
                    fontWeight: isSelected ? 700 : 600,
                    fontSize: { xs: "0.78rem", sm: "0.86rem" },
                    lineHeight: 1.25,
                    color: isSelected
                      ? useSacredAccent
                        ? "secondary.main"
                        : "primary.main"
                      : "text.primary",
                    width: "100%",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {m.name}
                </Typography>
              </ButtonBase>
            );
          })}
        </Box>

        {/* Legenda Ringkas */}
        <Stack
          direction="row"
          spacing={2}
          useFlexGap
          sx={{
            pt: 0.5,
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            useFlexGap
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
              <Box
                component="span"
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "primary.main",
                }}
              />
              <Typography variant="caption" color="text.secondary">
                Bulan berjalan
              </Typography>
            </Stack>

            <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
              <Box
                component="span"
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "secondary.main",
                }}
              />
              <Typography variant="caption" color="text.secondary">
                Bulan Haram (4 bulan mulia)
              </Typography>
            </Stack>

            <Stack direction="row" spacing={0.6} sx={{ alignItems: "center" }}>
              <Box
                component="span"
                sx={{ display: "inline-flex", color: "primary.main" }}
              >
                <AppIcon name="book" size={13} />
              </Box>
              <Typography variant="caption" color="text.secondary">
                Ada bacaan doa
              </Typography>
            </Stack>
          </Stack>

          {manualMonth !== null &&
            currentMonth !== null &&
            manualMonth !== currentMonth && (
              <Button
                size="small"
                variant="text"
                onClick={() => setManualMonth(null)}
                sx={{
                  py: 0,
                  px: 1,
                  minWidth: "auto",
                  fontSize: "0.74rem",
                  fontWeight: 700,
                }}
              >
                Kembali ke bulan ini
              </Button>
            )}
        </Stack>
      </Stack>
    </Paper>
  );
}
