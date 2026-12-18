"use client";

import Link from "next/link";
import { useMemo } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { CalendarDays, ArrowRight, SlidersHorizontal } from "lucide-react";
import { getHijriDate, getHijriMonthMeta } from "@/lib/hijri";
import { usePreferences } from "@/hooks/usePreferences";

export function HijriBanner() {
  const { prefs, hydrated, setHijriOffset } = usePreferences();

  const hijri = useMemo(
    () => (hydrated ? getHijriDate(new Date(), prefs.hijriOffset) : null),
    [hydrated, prefs.hijriOffset]
  );

  const monthMeta = getHijriMonthMeta(hijri?.month ?? 7);
  const targetSlug = monthMeta.collectionSlug ?? "bulan-rajab";

  return (
    <Paper
      elevation={0}
      sx={(theme) => ({
        position: "relative",
        overflow: "hidden",
        borderRadius: 5,
        p: { xs: 3, sm: 4 },
        color: "#ffffff",
        border: 1,
        borderColor: "rgba(15, 93, 78, 0.2)",
        background:
          "linear-gradient(135deg, #0f5d4e 0%, #126b5a 55%, #0b473c 100%)",
        ...theme.applyStyles("dark", {
          borderColor: "rgba(52, 211, 153, 0.25)",
          background:
            "linear-gradient(135deg, #122e27 0%, #14372e 55%, #0d221d 100%)",
        }),
      })}
    >
      <Box
        aria-hidden="true"
        sx={{
          pointerEvents: "none",
          position: "absolute",
          top: -64,
          right: -64,
          width: 220,
          height: 220,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.1)",
          filter: "blur(48px)",
        }}
      />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={3}
        sx={{
          position: "relative",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "flex-end" },
        }}
      >
        <Stack spacing={1.75} sx={{ maxWidth: 560 }}>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            <Chip
              size="small"
              icon={<CalendarDays size={14} color="#ffffff" />}
              label={hijri ? hijri.formatted : "Kalender Hijriah"}
              sx={{
                bgcolor: "rgba(255,255,255,0.16)",
                color: "#ffffff",
                backdropFilter: "blur(6px)",
                px: 0.5,
              }}
            />
            {monthMeta.isSacredMonth && (
              <Chip
                size="small"
                label="Bulan Haram"
                sx={{
                  bgcolor: "rgba(252, 211, 77, 0.22)",
                  color: "#fef3c7",
                }}
              />
            )}
          </Stack>

          <Box>
            <Typography
              variant="h4"
              component="h1"
              sx={{ fontSize: { xs: "1.55rem", sm: "1.95rem" }, color: "#fff" }}
            >
              Momen Bulan {monthMeta.name}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mt: 0.75,
                color: "rgba(255,255,255,0.86)",
                lineHeight: 1.65,
                fontSize: { xs: "0.875rem", sm: "0.95rem" },
              }}
            >
              {monthMeta.highlightNote}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.25} useFlexGap sx={{ pt: 0.5, flexWrap: "wrap" }}>
            <Button
              component={Link}
              href={`/momen/${targetSlug}`}
              variant="contained"
              endIcon={<ArrowRight size={16} />}
              sx={{
                bgcolor: "#ffffff",
                color: "#0f5d4e",
                "&:hover": { bgcolor: "#fef9ef" },
              }}
            >
              Baca Doa Bulan {monthMeta.name}
            </Button>

            {targetSlug !== "bulan-rajab" && (
              <Button
                component={Link}
                href="/momen/bulan-rajab"
                variant="outlined"
                sx={{
                  borderColor: "rgba(255,255,255,0.3)",
                  color: "#ffffff",
                  bgcolor: "rgba(255,255,255,0.1)",
                  "&:hover": {
                    borderColor: "rgba(255,255,255,0.5)",
                    bgcolor: "rgba(255,255,255,0.2)",
                  },
                }}
              >
                Doa Bulan Rajab
              </Button>
            )}

            <Button
              component={Link}
              href="/momen"
              variant="outlined"
              sx={{
                borderColor: "rgba(255,255,255,0.3)",
                color: "#ffffff",
                bgcolor: "rgba(255,255,255,0.1)",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.5)",
                  bgcolor: "rgba(255,255,255,0.2)",
                },
              }}
            >
              Semua Momen
            </Button>
          </Stack>
        </Stack>

        <Paper
          elevation={0}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1.5,
            py: 0.85,
            borderRadius: 3,
            bgcolor: "rgba(0,0,0,0.2)",
            border: "1px solid rgba(255,255,255,0.16)",
            color: "#ffffff",
          }}
        >
          <SlidersHorizontal size={14} />
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.85)" }}>
            Hilal:
          </Typography>
          <ToggleButtonGroup
            size="small"
            exclusive
            value={hydrated ? prefs.hijriOffset : 0}
            onChange={(_, val: -1 | 0 | 1 | null) => {
              if (val !== null) setHijriOffset(val);
            }}
            aria-label="Koreksi tanggal hilal"
            sx={{
              "& .MuiToggleButton-root": {
                px: 1,
                py: 0.25,
                fontSize: "0.75rem",
                color: "rgba(255,255,255,0.85)",
                borderColor: "rgba(255,255,255,0.22)",
                "&.Mui-selected": {
                  bgcolor: "#ffffff",
                  color: "#0f5d4e",
                  "&:hover": { bgcolor: "#fef9ef" },
                },
              },
            }}
          >
            <ToggleButton value={-1}>-1</ToggleButton>
            <ToggleButton value={0}>0</ToggleButton>
            <ToggleButton value={1}>+1</ToggleButton>
          </ToggleButtonGroup>
        </Paper>
      </Stack>
    </Paper>
  );
}
