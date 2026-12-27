"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { TASBIH_PRESETS, useTasbih } from "@/hooks/useTasbih";
import { AppIcon, ArabicText } from "@/components/ui";
import { CARD_SHADOW, COLORS, RADII } from "@/theme/tokens";

const TARGET_OPTIONS = [
  { value: 33, label: "33×" },
  { value: 99, label: "99×" },
  { value: 100, label: "100×" },
  { value: 0, label: "Bebas" },
];

export function TasbihCounter() {
  const {
    count,
    totalCount,
    target,
    presetId,
    vibrate,
    activePreset,
    increment,
    resetCount,
    resetAll,
    setTarget,
    selectPreset,
    toggleVibrate,
  } = useTasbih();

  const progress =
    target > 0
      ? Math.min(100, (count / target) * 100)
      : Math.min(100, ((count % 33) / 33) * 100);
  const reachedTarget = target > 0 && count >= target;

  return (
    <Stack spacing={2.25} sx={{ maxWidth: 560, mx: "auto" }}>
      {/* Baris Pilih Bacaan Dzikir (Scroll horizontal mulus di layar kecil) */}
      <Paper
        variant="outlined"
        sx={(theme) => ({
          p: { xs: 1.25, sm: 1.5 },
          borderRadius: RADII.xxl,
          borderColor: "divider",
          bgcolor: "background.paper",
          boxShadow: CARD_SHADOW.light,
          ...theme.applyStyles("dark", {
            boxShadow: CARD_SHADOW.dark,
          }),
        })}
      >
        <Box
          role="tablist"
          aria-label="Pilih bacaan dzikir"
          sx={{
            display: "flex",
            gap: 0.9,
            overflowX: "auto",
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {TASBIH_PRESETS.map((preset) => {
            const active = preset.id === presetId;
            return (
              <ButtonBase
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectPreset(preset.id)}
                sx={(theme) => ({
                  display: "inline-flex",
                  alignItems: "center",
                  px: 1.65,
                  py: 0.75,
                  borderRadius: "999px",
                  flexShrink: 0,
                  fontSize: "0.78rem",
                  fontWeight: active ? 700 : 600,
                  border: "1px solid",
                  borderColor: active ? "primary.main" : "divider",
                  bgcolor: active ? "primary.main" : COLORS.light.bgArabicBox,
                  color: active ? "primary.contrastText" : "text.secondary",
                  transition:
                    "background-color 150ms ease, border-color 150ms ease, color 150ms ease",
                  "&:hover": {
                    borderColor: "primary.main",
                    color: active ? "primary.contrastText" : "text.primary",
                  },
                  ...theme.applyStyles("dark", {
                    bgcolor: active ? "primary.main" : COLORS.dark.bgArabicBox,
                  }),
                })}
              >
                {preset.label}
              </ButtonBase>
            );
          })}
        </Box>
      </Paper>

      {/* Kartu Utama Tasbih */}
      <Paper
        variant="outlined"
        sx={(theme) => ({
          px: { xs: 2.25, sm: 3.5 },
          py: { xs: 3, sm: 3.75 },
          borderRadius: RADII.xxl,
          borderColor: reachedTarget ? "secondary.main" : "divider",
          bgcolor: "background.paper",
          boxShadow: CARD_SHADOW.light,
          transition: "border-color 220ms ease, box-shadow 220ms ease",
          ...theme.applyStyles("dark", {
            boxShadow: CARD_SHADOW.dark,
          }),
        })}
      >
        <Stack spacing={3} sx={{ alignItems: "center", textAlign: "center" }}>
          {/* Bacaan Arab & Latin */}
          <Stack spacing={0.5} sx={{ width: "100%" }}>
            <ArabicText text={activePreset.arabic} size="lg" align="center" />
            <Typography
              variant="body2"
              color="primary"
              sx={{ fontStyle: "italic", fontWeight: 600 }}
            >
              {activePreset.latin}
            </Typography>
          </Stack>

          {/* Tombol Lingkaran Tap Berdimensi (Tactile 3D) */}
          <Box
            sx={{
              position: "relative",
              width: 256,
              height: 256,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Halo Glow Halus di belakang cincin */}
            <Box
              aria-hidden="true"
              sx={(theme) => ({
                pointerEvents: "none",
                position: "absolute",
                inset: 10,
                borderRadius: "50%",
                background: reachedTarget
                  ? "radial-gradient(circle, rgba(169, 124, 47, 0.24) 0%, rgba(169, 124, 47, 0) 70%)"
                  : "radial-gradient(circle, rgba(15, 93, 78, 0.16) 0%, rgba(15, 93, 78, 0) 70%)",
                transition: "background 250ms ease",
                ...theme.applyStyles("dark", {
                  background: reachedTarget
                    ? "radial-gradient(circle, rgba(223, 183, 106, 0.22) 0%, rgba(223, 183, 106, 0) 70%)"
                    : "radial-gradient(circle, rgba(77, 182, 147, 0.18) 0%, rgba(77, 182, 147, 0) 70%)",
                }),
              })}
            />

            {/* Track Lingkaran Latar */}
            <CircularProgress
              variant="determinate"
              value={100}
              size={252}
              thickness={3.2}
              sx={{ position: "absolute", color: "action.hover" }}
            />

            {/* Cincin Progres */}
            <CircularProgress
              variant="determinate"
              value={progress}
              size={252}
              thickness={3.2}
              color={reachedTarget ? "secondary" : "primary"}
              sx={{
                position: "absolute",
                "& .MuiCircularProgress-circle": {
                  strokeLinecap: "round",
                  transition: "stroke-dashoffset 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                },
              }}
            />

            {/* Pad Tap Utama */}
            <ButtonBase
              onClick={increment}
              aria-label="Tambah hitungan tasbih"
              sx={(theme) => ({
                position: "relative",
                width: 204,
                height: 204,
                borderRadius: "50%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid",
                borderColor: reachedTarget
                  ? "secondary.main"
                  : COLORS.light.primaryBorder,
                background:
                  "linear-gradient(155deg, #ffffff 0%, #f3efe6 100%)",
                boxShadow: reachedTarget
                  ? "0 16px 32px -12px rgba(169, 124, 47, 0.38), inset 0 2px 0 rgba(255, 255, 255, 0.95), inset 0 -4px 10px rgba(169, 124, 47, 0.08)"
                  : "0 16px 32px -12px rgba(15, 93, 78, 0.24), inset 0 2px 0 rgba(255, 255, 255, 0.95), inset 0 -4px 10px rgba(15, 23, 20, 0.06)",
                transition:
                  "transform 110ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms ease, border-color 200ms ease",
                "&:hover": {
                  transform: "scale(1.015)",
                },
                "&:active": {
                  transform: "scale(0.955)",
                  boxShadow:
                    "0 6px 14px -8px rgba(15, 93, 78, 0.26), inset 0 2px 6px rgba(15, 23, 20, 0.08)",
                },
                "&:focus-visible": {
                  outline: "3px solid",
                  outlineColor: "primary.main",
                  outlineOffset: "4px",
                },
                ...theme.applyStyles("dark", {
                  borderColor: reachedTarget
                    ? "secondary.main"
                    : COLORS.dark.primaryBorder,
                  background:
                    "linear-gradient(155deg, #252932 0%, #191c22 100%)",
                  boxShadow: reachedTarget
                    ? "0 16px 34px -10px rgba(223, 183, 106, 0.26), inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -4px 12px rgba(0, 0, 0, 0.45)"
                    : "0 16px 34px -10px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -4px 12px rgba(0, 0, 0, 0.45)",
                  "&:active": {
                    transform: "scale(0.955)",
                    boxShadow:
                      "0 6px 16px -6px rgba(0, 0, 0, 0.6), inset 0 2px 8px rgba(0, 0, 0, 0.55)",
                  },
                }),
              })}
            >
              <Typography
                variant="h2"
                component="span"
                sx={{
                  fontWeight: 800,
                  fontSize: "3.4rem",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  fontVariantNumeric: "tabular-nums",
                  color: reachedTarget ? "secondary.main" : "text.primary",
                }}
              >
                {count}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  mt: 0.75,
                  fontWeight: 700,
                  fontSize: "0.76rem",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {target > 0 ? `Target ${target}×` : "Mode Bebas"}
              </Typography>

              <Stack
                direction="row"
                spacing={0.5}
                sx={{
                  mt: 1.5,
                  alignItems: "center",
                  color: reachedTarget ? "secondary.main" : "primary.main",
                  opacity: 0.9,
                }}
              >
                <AppIcon
                  name={reachedTarget ? "checkCircle" : "sparkles"}
                  size={14}
                />
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 700, fontSize: "0.7rem" }}
                >
                  {reachedTarget ? "Target tercapai" : "Ketuk untuk hitung"}
                </Typography>
              </Stack>
            </ButtonBase>
          </Box>

          {/* Pill Notifikasi Target Tercapai */}
          {reachedTarget && (
            <Box
              role="status"
              sx={(theme) => ({
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,
                px: 1.75,
                py: 0.7,
                borderRadius: "999px",
                fontSize: "0.78rem",
                fontWeight: 700,
                bgcolor: COLORS.light.secondarySoft,
                color: "secondary.main",
                border: "1px solid",
                borderColor: "secondary.main",
                ...theme.applyStyles("dark", {
                  bgcolor: COLORS.dark.secondarySoft,
                }),
              })}
            >
              <AppIcon name="checkCircle" size={16} />
              <span>Alhamdulillah, target {target}× tercapai!</span>
            </Box>
          )}

          {/* Panel Pengaturan & Statistik Terintegrasi */}
          <Box
            sx={(theme) => ({
              width: "100%",
              p: { xs: 1.75, sm: 2 },
              borderRadius: RADII.xl,
              bgcolor: COLORS.light.bgArabicBox,
              border: "1px solid",
              borderColor: "divider",
              ...theme.applyStyles("dark", {
                bgcolor: COLORS.dark.bgArabicBox,
              }),
            })}
          >
            <Stack spacing={1.75}>
              {/* Pilih Target */}
              <Stack
                direction="row"
                useFlexGap
                spacing={1.25}
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontWeight: 700, fontSize: "0.75rem" }}
                >
                  Target Hitungan
                </Typography>

                <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
                  {TARGET_OPTIONS.map((opt) => {
                    const active = target === opt.value;
                    return (
                      <ButtonBase
                        key={opt.value}
                        type="button"
                        onClick={() => setTarget(opt.value)}
                        aria-pressed={active}
                        sx={{
                          px: 1.35,
                          py: 0.45,
                          borderRadius: "999px",
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          border: "1px solid",
                          borderColor: active ? "primary.main" : "divider",
                          bgcolor: active ? "primary.main" : "background.paper",
                          color: active ? "primary.contrastText" : "text.secondary",
                          transition:
                            "background-color 140ms ease, border-color 140ms ease, color 140ms ease",
                          "&:hover": {
                            borderColor: "primary.main",
                          },
                        }}
                      >
                        {opt.label}
                      </ButtonBase>
                    );
                  })}
                </Stack>
              </Stack>

              <Divider />

              {/* Total + Tombol Aksi */}
              <Stack
                direction="row"
                useFlexGap
                spacing={1.25}
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                }}
              >
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontSize: "0.76rem" }}
                >
                  Total tersimpan:{" "}
                  <Box
                    component="strong"
                    sx={{
                      color: "text.primary",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {totalCount}
                  </Box>
                </Typography>

                <Stack
                  direction="row"
                  spacing={0.75}
                  useFlexGap
                  sx={{ flexWrap: "wrap", alignItems: "center" }}
                >
                  <Button
                    size="small"
                    variant={vibrate ? "contained" : "outlined"}
                    color={vibrate ? "primary" : "inherit"}
                    startIcon={<AppIcon name="vibrate" size={15} />}
                    onClick={toggleVibrate}
                    sx={{
                      borderRadius: "999px",
                      px: 1.5,
                      py: 0.45,
                      fontSize: "0.74rem",
                      borderColor: vibrate ? undefined : "divider",
                      bgcolor: vibrate ? undefined : "background.paper",
                    }}
                  >
                    Getar
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    color="inherit"
                    startIcon={<AppIcon name="reset" size={15} />}
                    onClick={resetCount}
                    sx={{
                      borderRadius: "999px",
                      px: 1.5,
                      py: 0.45,
                      fontSize: "0.74rem",
                      borderColor: "divider",
                      bgcolor: "background.paper",
                    }}
                  >
                    Reset
                  </Button>

                  {totalCount > 0 && (
                    <Button
                      size="small"
                      variant="text"
                      color="inherit"
                      onClick={resetAll}
                      sx={{
                        borderRadius: "999px",
                        px: 1.1,
                        py: 0.45,
                        minWidth: "auto",
                        fontSize: "0.72rem",
                        color: "text.secondary",
                      }}
                    >
                      Hapus Total
                    </Button>
                  )}
                </Stack>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Stack>
  );
}
