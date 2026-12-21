"use client";

import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { RADII } from "@/theme/tokens";

interface EmptyStateProps {
  title: string;
  description?: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: { xs: 4, sm: 5 },
        borderRadius: RADII.xl,
        borderStyle: "dashed",
        borderColor: "divider",
        textAlign: "center",
      }}
    >
      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      {description && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 0.75, maxWidth: 420, mx: "auto", lineHeight: 1.6 }}
        >
          {description}
        </Typography>
      )}
    </Paper>
  );
}
