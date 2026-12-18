"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CircleDot } from "lucide-react";

export function TasbihHeaderView() {
  return (
    <Stack
      spacing={1}
      sx={{
        mb: 3,
        maxWidth: 560,
        mx: "auto",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <Box>
        <Chip
          size="small"
          icon={<CircleDot size={14} />}
          label="Tasbih Digital"
          color="primary"
          variant="outlined"
        />
      </Box>
      <Typography variant="h4" component="h1" sx={{ fontSize: { xs: "1.6rem", sm: "2rem" } }}>
        Penghitung Dzikir Harian
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Hitungan tersimpan otomatis di browser perangkatmu tanpa iklan dan tanpa perlu login.
      </Typography>
    </Stack>
  );
}
