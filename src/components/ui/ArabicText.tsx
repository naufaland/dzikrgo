"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ArabicFontSize } from "@/hooks/usePreferences";
import { ARABIC_TYPOGRAPHY, COLORS, RADII } from "@/theme/tokens";

interface ArabicTextProps {
  text: string;
  size?: ArabicFontSize;
  align?: "right" | "center";
  framed?: boolean;
}

export function ArabicText({
  text,
  size = "md",
  align = "right",
  framed = false,
}: ArabicTextProps) {
  const metrics = ARABIC_TYPOGRAPHY[size];

  const content = (
    <Typography
      className="font-arabic"
      sx={{
        whiteSpace: "pre-line",
        textAlign: align,
        fontSize: { xs: metrics.xs, sm: metrics.sm },
        lineHeight: metrics.lineHeight,
        color: "text.primary",
      }}
    >
      {text}
    </Typography>
  );

  if (!framed) {
    return content;
  }

  return (
    <Box
      sx={(theme) => ({
        px: { xs: 2, sm: 2.75 },
        py: { xs: 2, sm: 2.5 },
        borderRadius: RADII.lg,
        bgcolor: "rgba(15, 93, 78, 0.035)",
        border: "1px solid",
        borderColor: "divider",
        borderRightWidth: "3px",
        borderRightColor: "primary.main",
        ...theme.applyStyles("dark", {
          bgcolor: "rgba(255, 255, 255, 0.025)",
          borderRightColor: COLORS.dark.primary,
        }),
      })}
    >
      {content}
    </Box>
  );
}
