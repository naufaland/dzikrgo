"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { AppIconName } from "@/theme/icons";
import { CARD_SHADOW, COLORS, RADII, type BadgeTone } from "@/theme/tokens";
import { AppIcon } from "./AppIcon";

export interface IconLauncherItem {
  id: string;
  href: string;
  label: string;
  icon: AppIconName;
  tone: BadgeTone;
}

interface IconLauncherGridProps {
  items: readonly IconLauncherItem[];
  columns?: number;
}

export function IconLauncherGrid({
  items,
  columns = 5,
}: IconLauncherGridProps) {
  return (
    <Paper
      variant="outlined"
      sx={(theme) => ({
        px: { xs: 1.25, sm: 2.5 },
        py: { xs: 2, sm: 2.75 },
        borderRadius: RADII.xxl,
        borderColor: "divider",
        bgcolor: "background.paper",
        boxShadow: CARD_SHADOW.light,
        ...theme.applyStyles("dark", {
          boxShadow: CARD_SHADOW.dark,
        }),
      })}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap: { xs: 1, sm: 2 },
        }}
      >
        {items.map(({ id, href, label, icon, tone }) => {
          const toneColors = COLORS.tones[tone];
          return (
            <Box
              key={id}
              component={Link}
              href={href}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 1,
                textDecoration: "none",
                color: "text.primary",
                "&:hover .dzikr-icon-tile": {
                  transform: "translateY(-3px)",
                  borderColor: "primary.main",
                },
                "&:active .dzikr-icon-tile": {
                  transform: "scale(0.96)",
                },
              }}
            >
              <ButtonBase
                component="div"
                className="dzikr-icon-tile"
                sx={(theme) => ({
                  width: { xs: 50, sm: 58 },
                  height: { xs: 50, sm: 58 },
                  borderRadius: "14px",
                  bgcolor: "#ffffff",
                  border: 1,
                  borderColor: "divider",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: toneColors.light.color,
                  boxShadow: "0 1px 3px rgba(15, 23, 20, 0.06)",
                  transition:
                    "transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease",
                  ...theme.applyStyles("dark", {
                    bgcolor: COLORS.dark.bgArabicBox,
                    color: toneColors.dark.color,
                    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.3)",
                  }),
                })}
              >
                <AppIcon name={icon} size={28} />
              </ButtonBase>

              <Typography
                variant="caption"
                sx={{
                  fontWeight: 500,
                  fontSize: { xs: "0.7rem", sm: "0.82rem" },
                  lineHeight: 1.3,
                  textAlign: "center",
                  color: "text.primary",
                  maxWidth: 100,
                }}
              >
                {label}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Paper>
  );
}
