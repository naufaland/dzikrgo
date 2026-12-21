"use client";

import { useMemo } from "react";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { getHijriDate, HIJRI_MONTHS } from "@/lib/hijri";
import { useHydrated } from "@/lib/storage";
import { ActionCard, IconBadge } from "@/components/ui";

export function HijriMonthsGrid() {
  const hydrated = useHydrated();

  const currentMonth = useMemo(() => {
    if (!hydrated) return null;
    return getHijriDate(new Date()).month;
  }, [hydrated]);

  return (
    <Grid container spacing={2}>
      {HIJRI_MONTHS.map((m) => {
        const isCurrent = hydrated && m.month === currentMonth;
        const href = `/momen/${m.collectionSlug ?? "hari-raya-awal-bulan"}`;

        return (
          <Grid key={m.month} size={{ xs: 12, sm: 6, md: 4 }}>
            <ActionCard
              href={href}
              highlight={isCurrent ? "primary" : "none"}
              footerLabel="Lihat amalan & doa"
              footerIcon="up-right"
              padding={2.25}
            >
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", justifyContent: "space-between" }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <IconBadge size="sm" variant={isCurrent ? "solid" : "muted"}>
                    {m.month}
                  </IconBadge>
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
            </ActionCard>
          </Grid>
        );
      })}
    </Grid>
  );
}
