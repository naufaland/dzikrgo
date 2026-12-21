"use client";

import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import { COLORS, RADII } from "@/theme/tokens";

interface IconBadgeProps {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "soft" | "solid" | "muted";
}

const SIZE_MAP = {
  sm: { box: 28, radius: RADII.sm, fontSize: "0.75rem" },
  md: { box: 38, radius: RADII.md, fontSize: "0.82rem" },
  lg: { box: 42, radius: RADII.md, fontSize: "0.9rem" },
} as const;

export function IconBadge({
  children,
  size = "md",
  variant = "soft",
}: IconBadgeProps) {
  const dim = SIZE_MAP[size];

  return (
    <Box
      sx={(theme) => ({
        width: dim.box,
        height: dim.box,
        borderRadius: dim.radius,
        fontSize: dim.fontSize,
        fontWeight: 700,
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        ...(variant === "solid" && {
          bgcolor: "primary.main",
          color: "primary.contrastText",
        }),
        ...(variant === "muted" && {
          bgcolor: "action.hover",
          color: "text.secondary",
        }),
        ...(variant === "soft" && {
          color: "primary.main",
          bgcolor: COLORS.light.primarySoft,
          ...theme.applyStyles("dark", {
            bgcolor: COLORS.dark.primarySoft,
          }),
        }),
      })}
    >
      {children}
    </Box>
  );
}
