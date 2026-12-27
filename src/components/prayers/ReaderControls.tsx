"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { usePreferences, type ArabicFontSize } from "@/hooks/usePreferences";
import { AppIcon } from "@/components/ui";
import { CARD_SHADOW, COLORS, RADII } from "@/theme/tokens";

interface ReaderControlsProps {
  showReset?: boolean;
  onResetProgress?: () => void;
  completedCount?: number;
  totalCount?: number;
}

const SIZE_OPTIONS: { value: ArabicFontSize; label: string }[] = [
  { value: "sm", label: "Kecil" },
  { value: "md", label: "Sedang" },
  { value: "lg", label: "Besar" },
  { value: "xl", label: "Jumbo" },
];

export function ReaderControls({
  showReset = false,
  onResetProgress,
  completedCount = 0,
  totalCount = 0,
}: ReaderControlsProps) {
  const {
    prefs,
    setArabicSize,
    toggleTransliteration,
    toggleTranslation,
  } = usePreferences();

  return (
    <Paper
      variant="outlined"
      sx={(theme) => ({
        p: { xs: 1.5, sm: 2 },
        borderRadius: RADII.xxl,
        borderColor: "divider",
        bgcolor: "background.paper",
        boxShadow: CARD_SHADOW.light,
        ...theme.applyStyles("dark", {
          boxShadow: CARD_SHADOW.dark,
        }),
      })}
    >
      <Stack
        direction="row"
        useFlexGap
        spacing={1.5}
        sx={{
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Ukuran Huruf Arab */}
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ alignItems: "center", color: "text.secondary" }}
          >
            <AppIcon name="fontSize" size={16} />
            <Typography
              variant="caption"
              sx={{ fontWeight: 700, fontSize: "0.75rem" }}
            >
              Arab
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={0.65}
            useFlexGap
            role="radiogroup"
            aria-label="Ukuran huruf Arab"
            sx={{ flexWrap: "wrap" }}
          >
            {SIZE_OPTIONS.map((opt) => {
              const active = prefs.arabicSize === opt.value;
              return (
                <ButtonBase
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setArabicSize(opt.value)}
                  sx={(theme) => ({
                    px: 1.35,
                    py: 0.45,
                    borderRadius: "999px",
                    fontSize: "0.74rem",
                    fontWeight: active ? 700 : 600,
                    border: "1px solid",
                    borderColor: active ? "primary.main" : "divider",
                    bgcolor: active
                      ? "primary.main"
                      : COLORS.light.bgArabicBox,
                    color: active ? "primary.contrastText" : "text.secondary",
                    transition:
                      "background-color 140ms ease, border-color 140ms ease, color 140ms ease",
                    "&:hover": {
                      borderColor: "primary.main",
                      color: active ? "primary.contrastText" : "text.primary",
                    },
                    ...theme.applyStyles("dark", {
                      bgcolor: active
                        ? "primary.main"
                        : COLORS.dark.bgArabicBox,
                    }),
                  })}
                >
                  {opt.label}
                </ButtonBase>
              );
            })}
          </Stack>
        </Stack>

        {/* Toggle Latin, Arti & Reset */}
        <Stack
          direction="row"
          spacing={0.75}
          useFlexGap
          sx={{ flexWrap: "wrap", alignItems: "center" }}
        >
          <ButtonBase
            type="button"
            aria-pressed={prefs.showTransliteration}
            onClick={toggleTransliteration}
            sx={(theme) => ({
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              px: 1.45,
              py: 0.5,
              borderRadius: "999px",
              fontSize: "0.74rem",
              fontWeight: 700,
              border: "1px solid",
              borderColor: prefs.showTransliteration
                ? "primary.main"
                : "divider",
              bgcolor: prefs.showTransliteration
                ? COLORS.light.primarySoft
                : COLORS.light.bgArabicBox,
              color: prefs.showTransliteration
                ? "primary.main"
                : "text.secondary",
              transition:
                "background-color 140ms ease, border-color 140ms ease, color 140ms ease",
              "&:hover": {
                borderColor: "primary.main",
              },
              ...theme.applyStyles("dark", {
                bgcolor: prefs.showTransliteration
                  ? COLORS.dark.primarySoft
                  : COLORS.dark.bgArabicBox,
              }),
            })}
          >
            {prefs.showTransliteration && <AppIcon name="checkCircle" size={14} />}
            <span>Latin</span>
          </ButtonBase>

          <ButtonBase
            type="button"
            aria-pressed={prefs.showTranslation}
            onClick={toggleTranslation}
            sx={(theme) => ({
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              px: 1.45,
              py: 0.5,
              borderRadius: "999px",
              fontSize: "0.74rem",
              fontWeight: 700,
              border: "1px solid",
              borderColor: prefs.showTranslation ? "primary.main" : "divider",
              bgcolor: prefs.showTranslation
                ? COLORS.light.primarySoft
                : COLORS.light.bgArabicBox,
              color: prefs.showTranslation ? "primary.main" : "text.secondary",
              transition:
                "background-color 140ms ease, border-color 140ms ease, color 140ms ease",
              "&:hover": {
                borderColor: "primary.main",
              },
              ...theme.applyStyles("dark", {
                bgcolor: prefs.showTranslation
                  ? COLORS.dark.primarySoft
                  : COLORS.dark.bgArabicBox,
              }),
            })}
          >
            {prefs.showTranslation && <AppIcon name="checkCircle" size={14} />}
            <span>Arti</span>
          </ButtonBase>

          {showReset && onResetProgress && (
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              startIcon={<AppIcon name="reset" size={14} />}
              onClick={onResetProgress}
              sx={{
                borderRadius: "999px",
                px: 1.45,
                py: 0.45,
                fontSize: "0.74rem",
                borderColor: "divider",
                color: "text.secondary",
                "&:hover": {
                  borderColor: "primary.main",
                  color: "text.primary",
                },
              }}
            >
              Reset{" "}
              <Box
                component="span"
                sx={{ ml: 0.4, fontVariantNumeric: "tabular-nums" }}
              >
                ({completedCount}/{totalCount})
              </Box>
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
