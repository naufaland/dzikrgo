"use client";

import Link from "next/link";
import { useMemo } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowUpRight } from "lucide-react";
import { getHijriDate, HIJRI_MONTHS } from "@/lib/hijri";
import { usePreferences } from "@/hooks/usePreferences";

export function HijriMonthsGrid() {
  const { prefs, hydrated } = usePreferences();

  const currentMonth = useMemo(() => {
    if (!hydrated) return null;
    return getHijriDate(new Date(), prefs.hijriOffset).month;
  }, [hydrated, prefs.hijriOffset]);

  return (
    <Grid container spacing={2}>
      {HIJRI_MONTHS.map((m) => {
        const isCurrent = hydrated && m.month === currentMonth;
        const href = `/momen/${m.collectionSlug ?? "hari-raya-awal-bulan"}`;

        return (
          <Grid key={m.month} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={(theme) => ({
                height: "100%",
                borderColor: isCurrent ? "primary.main" : "divider",
                bgcolor: isCurrent ? "rgba(15, 93, 78, 0.06)" : "background.paper",
                transition: "border-color 150ms ease",
                "&:hover": {
                  borderColor: "primary.main",
                },
                ...theme.applyStyles("dark", {
                  bgcolor: isCurrent ? "rgba(52, 211, 153, 0.12)" : "background.paper",
                }),
              })}
            >
              <CardActionArea
                component={Link}
                href={href}
                sx={{ height: "100%", display: "flex", alignItems: "stretch" }}
              >
                <CardContent
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 1.5,
                  }}
                >
                  <Box>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center", justifyContent: "space-between" }}
                    >
                      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                        <Box
                          sx={{
                            width: 26,
                            height: 26,
                            borderRadius: 1.5,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            bgcolor: isCurrent ? "primary.main" : "action.hover",
                            color: isCurrent
                              ? "primary.contrastText"
                              : "text.secondary",
                          }}
                        >
                          {m.month}
                        </Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {m.name}
                        </Typography>
                      </Stack>

                      <Stack direction="row" spacing={0.5}>
                        {isCurrent && (
                          <Chip
                            label="Bulan Ini"
                            size="small"
                            color="primary"
                            sx={{ height: 22, fontSize: "0.68rem" }}
                          />
                        )}
                        {m.isSacredMonth && (
                          <Chip
                            label="Haram"
                            size="small"
                            color="secondary"
                            variant="outlined"
                            sx={{ height: 22, fontSize: "0.68rem" }}
                          />
                        )}
                      </Stack>
                    </Stack>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: "block", mt: 1.25, lineHeight: 1.6 }}
                    >
                      {m.highlightNote}
                    </Typography>
                  </Box>

                  <Stack
                    direction="row"
                    spacing={0.5}
                    sx={{ alignItems: "center", color: "primary.main" }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      Lihat amalan &amp; doa
                    </Typography>
                    <ArrowUpRight size={14} />
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}
