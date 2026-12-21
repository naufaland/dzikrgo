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
        px: { xs: 2, sm: 3 },
        py: 2.5,
        borderRadius: RADII.lg,
        bgcolor: COLORS.light.bgArabicBox,
        ...theme.applyStyles("dark", {
          bgcolor: COLORS.dark.bgArabicBox,
        }),
      })}
    >
      {content}
    </Box>
  );
}
