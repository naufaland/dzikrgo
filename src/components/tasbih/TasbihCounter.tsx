"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { RotateCcw, Smartphone, Sparkles } from "lucide-react";
import { TASBIH_PRESETS, useTasbih } from "@/hooks/useTasbih";

const TARGET_OPTIONS = [
  { value: 33, label: "33x" },
  { value: 99, label: "99x" },
  { value: 100, label: "100x" },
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
    <Stack spacing={3} sx={{ maxWidth: 560, mx: "auto" }}>
      {/* Pilih Preset Kalimat Thayyibah */}
      <Card>
        <CardContent sx={{ p: 2.25, "&:last-child": { pb: 2.25 } }}>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "block",
              mb: 1.25,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 0.6,
            }}
          >
            Pilih Bacaan Dzikir
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            {TASBIH_PRESETS.map((preset) => {
              const active = preset.id === presetId;
              return (
                <Chip
                  key={preset.id}
                  label={preset.label}
                  clickable
                  color={active ? "primary" : "default"}
                  variant={active ? "filled" : "outlined"}
                  onClick={() => selectPreset(preset.id)}
                />
              );
            })}
          </Stack>
        </CardContent>
      </Card>

      {/* Kartu Utama Tasbih */}
      <Card>
        <CardContent
          sx={{
            px: { xs: 2.5, sm: 4 },
            py: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Typography
            className="font-arabic"
            sx={{ fontSize: { xs: "2rem", sm: "2.4rem" }, lineHeight: 2.1 }}
          >
            {activePreset.arabic}
          </Typography>
          <Typography
            variant="body2"
            color="primary"
            sx={{ fontStyle: "italic", fontWeight: 600 }}
          >
            {activePreset.latin}
          </Typography>

          {/* Tombol Lingkaran Besar dengan Material Ripple & CircularProgress */}
          <Box
            sx={{
              position: "relative",
              mt: 3.5,
              width: 244,
              height: 244,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CircularProgress
              variant="determinate"
              value={100}
              size={244}
              thickness={3.2}
              sx={{
                position: "absolute",
                color: "action.hover",
              }}
            />
            <CircularProgress
              variant="determinate"
              value={progress}
              size={244}
              thickness={3.2}
              color={reachedTarget ? "secondary" : "primary"}
              sx={{
                position: "absolute",
                "& .MuiCircularProgress-circle": {
                  strokeLinecap: "round",
                },
              }}
            />

            <ButtonBase
              onClick={increment}
              aria-label="Tambah hitungan tasbih"
              sx={(theme) => ({
                width: 196,
                height: 196,
                borderRadius: "50%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                border: 1,
                borderColor: "divider",
                bgcolor: "#f6f3ec",
                transition: "transform 100ms ease",
                "&:active": {
                  transform: "scale(0.96)",
                },
                ...theme.applyStyles("dark", {
                  bgcolor: "rgba(52, 211, 153, 0.08)",
                }),
              })}
            >
              <Typography
                variant="h2"
                component="span"
                sx={{
                  fontWeight: 800,
                  fontSize: "3.2rem",
                  lineHeight: 1,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {count}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ mt: 0.75, fontWeight: 600 }}
              >
                {target > 0 ? `Target ${target}` : "Mode Bebas"}
              </Typography>
              <Chip
                icon={<Sparkles size={12} />}
                label="Ketuk di sini"
                size="small"
                color="primary"
                variant="outlined"
                sx={{ mt: 1.5, height: 24, fontSize: "0.7rem", pointerEvents: "none" }}
              />
            </ButtonBase>
          </Box>

          {reachedTarget && (
            <Alert severity="success" sx={{ mt: 2.5, borderRadius: 3 }}>
              Alhamdulillah, target {target}x tercapai!
            </Alert>
          )}

          <Divider flexItem sx={{ my: 3 }} />

          {/* Kontrol Target & Reset */}
          <Stack spacing={2} sx={{ width: "100%" }}>
            <Stack
              direction="row"
              useFlexGap
              spacing={1.5}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                Target Hitungan
              </Typography>
              <ToggleButtonGroup
                size="small"
                exclusive
                value={target}
                onChange={(_, val: number | null) => {
                  if (val !== null) setTarget(val);
                }}
              >
                {TARGET_OPTIONS.map((opt) => (
                  <ToggleButton
                    key={opt.value}
                    value={opt.value}
                    sx={{ px: 1.5, py: 0.4, fontSize: "0.75rem" }}
                  >
                    {opt.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </Stack>

            <Stack
              direction="row"
              useFlexGap
              spacing={1.5}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Total tersimpan:{" "}
                <strong style={{ fontVariantNumeric: "tabular-nums" }}>
                  {totalCount}
                </strong>
              </Typography>

              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
                <Button
                  size="small"
                  variant={vibrate ? "contained" : "outlined"}
                  color={vibrate ? "primary" : "inherit"}
                  startIcon={<Smartphone size={14} />}
                  onClick={toggleVibrate}
                  sx={{ fontSize: "0.75rem" }}
                >
                  Getar: {vibrate ? "Aktif" : "Mati"}
                </Button>

                <Button
                  size="small"
                  variant="outlined"
                  color="inherit"
                  startIcon={<RotateCcw size={14} />}
                  onClick={resetCount}
                  sx={{ fontSize: "0.75rem", borderColor: "divider" }}
                >
                  Reset
                </Button>

                {totalCount > 0 && (
                  <Button
                    size="small"
                    variant="text"
                    color="inherit"
                    onClick={resetAll}
                    sx={{ fontSize: "0.75rem", color: "text.secondary" }}
                  >
                    Reset Total
                  </Button>
                )}
              </Stack>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
