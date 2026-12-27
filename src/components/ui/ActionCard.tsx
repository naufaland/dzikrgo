"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/theme/tokens";
import { AppIcon } from "./AppIcon";

interface ActionCardProps {
  href: string;
  children: ReactNode;
  footerLabel?: string;
  footerIcon?: "right" | "up-right";
  highlight?: "none" | "primary" | "secondary";
  padding?: number;
}

export function ActionCard({
  href,
  children,
  footerLabel,
  footerIcon = "right",
  highlight = "none",
  padding = 2.5,
}: ActionCardProps) {
  const footerIconName = footerIcon === "up-right" ? "arrowUpRight" : "arrowRight";

  return (
    <Card
      sx={(theme) => ({
        height: "100%",
        borderColor:
          highlight === "primary"
            ? "primary.main"
            : highlight === "secondary"
              ? "secondary.main"
              : "divider",
        bgcolor:
          highlight === "primary" ? COLORS.light.primarySoft : "background.paper",
        transition: "border-color 150ms ease, transform 150ms ease",
        "&:hover": {
          borderColor:
            highlight === "secondary" ? "secondary.main" : "primary.main",
        },
        ...theme.applyStyles("dark", {
          bgcolor:
            highlight === "primary" ? COLORS.dark.primarySoft : "background.paper",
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
            p: padding,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 2,
            "&:last-child": { pb: padding },
          }}
        >
          <Box sx={{ width: "100%" }}>{children}</Box>

          {footerLabel && (
            <Stack
              direction="row"
              spacing={0.5}
              sx={{ alignItems: "center", color: "primary.main" }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                {footerLabel}
              </Typography>
              <AppIcon name={footerIconName} size={15} />
            </Stack>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
