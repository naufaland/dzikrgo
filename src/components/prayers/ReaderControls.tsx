"use client";

import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { usePreferences, type ArabicFontSize } from "@/hooks/usePreferences";
import { AppIcon } from "@/components/ui";
import { RADII } from "@/theme/tokens";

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
      sx={{
        p: { xs: 1.75, sm: 2 },
        borderRadius: RADII.lg,
        borderColor: "divider",
      }}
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
        <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap" }}>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", color: "text.secondary" }}>
            <AppIcon name="fontSize" size={16} />
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              Huruf Arab:
            </Typography>
          </Stack>

          <ToggleButtonGroup
            size="small"
            exclusive
            value={prefs.arabicSize}
            onChange={(_, val: ArabicFontSize | null) => {
              if (val) setArabicSize(val);
            }}
            aria-label="Ukuran huruf Arab"
          >
            {SIZE_OPTIONS.map((opt) => (
              <ToggleButton
                key={opt.value}
                value={opt.value}
                sx={{ px: 1.25, py: 0.4, fontSize: "0.75rem" }}
              >
                {opt.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Stack>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
          <Button
            size="small"
            variant={prefs.showTransliteration ? "contained" : "outlined"}
            color={prefs.showTransliteration ? "primary" : "inherit"}
            onClick={toggleTransliteration}
            sx={{ fontSize: "0.75rem", py: 0.5, px: 1.5 }}
          >
            Latin: {prefs.showTransliteration ? "Aktif" : "Sembunyi"}
          </Button>

          <Button
            size="small"
            variant={prefs.showTranslation ? "contained" : "outlined"}
            color={prefs.showTranslation ? "primary" : "inherit"}
            onClick={toggleTranslation}
            sx={{ fontSize: "0.75rem", py: 0.5, px: 1.5 }}
          >
            Arti: {prefs.showTranslation ? "Aktif" : "Sembunyi"}
          </Button>

          {showReset && onResetProgress && (
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              startIcon={<AppIcon name="reset" size={15} />}
              onClick={onResetProgress}
              sx={{
                fontSize: "0.75rem",
                py: 0.5,
                px: 1.5,
                borderColor: "divider",
              }}
            >
              Reset ({completedCount}/{totalCount})
            </Button>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
