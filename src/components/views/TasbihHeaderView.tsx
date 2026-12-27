"use client";

import Box from "@mui/material/Box";
import { PageHeader } from "@/components/ui";
import { TASBIH_PRESETS } from "@/hooks/useTasbih";

export function TasbihHeaderView() {
  return (
    <Box sx={{ maxWidth: 560, mx: "auto" }}>
      <PageHeader
        title="Tasbih Digital"
        description="Penghitung dzikir harian yang tersimpan otomatis di perangkatmu."
        summaryLabel={`${TASBIH_PRESETS.length} Bacaan Dzikir`}
        summaryIcon="tasbih"
        mb={2.5}
      />
    </Box>
  );
}
