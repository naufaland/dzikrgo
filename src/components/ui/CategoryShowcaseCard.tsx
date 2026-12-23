"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { AppIconName } from "@/theme/icons";
import { CARD_SHADOW, COLORS, RADII, type BadgeTone } from "@/theme/tokens";
import { AppIcon } from "./AppIcon";

export interface CategoryShowcaseItem {
  id: string;
  label: string;
  href: string;
  featured?: boolean;
}

export interface CategoryShowcaseCardProps {
  title: string;
  description: string;
  metaLabel?: string;
  icon: AppIconName;
  tone: BadgeTone;
  href: string;
  items: CategoryShowcaseItem[];
}

export function CategoryShowcaseCard({
  title,
  description,
  metaLabel,
  icon,
  tone,
  href,
  items,
}: CategoryShowcaseCardProps) {
  const palette = COLORS.tones[tone];
  const topicPreview = items.map((item) => item.label).join(" · ");

  return (
    <Box
      component={Link}
      href={href}
      sx={(theme) => ({
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        p: { xs: 2.25, sm: 2.75 },
        borderRadius: RADII.xxl,
        textDecoration: "none",
        color: "text.primary",
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        boxShadow: CARD_SHADOW.light,
        transition:
          "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, box-shadow 180ms ease",
        "&:hover": {
          transform: "translateY(-3px)",
          borderColor: palette.light.color,
          boxShadow: CARD_SHADOW.lightHover,
        },
        "&:hover .category-arrow": {
          transform: "translateX(3px)",
          color: palette.light.color,
        },
        "&:active": {
          transform: "translateY(-1px) scale(0.994)",
        },
        "&:focus-visible": {
          outline: "3px solid",
          outlineColor: "primary.main",
          outlineOffset: "2px",
        },
        ...theme.applyStyles("dark", {
          boxShadow: CARD_SHADOW.dark,
          "&:hover": {
            transform: "translateY(-3px)",
            borderColor: palette.dark.color,
            boxShadow: CARD_SHADOW.darkHover,
          },
          "&:hover .category-arrow": {
            transform: "translateX(3px)",
            color: palette.dark.color,
          },
        }),
      })}
    >
      <Stack spacing={1.75}>
        {/* Baris Atas: Ikon Tile + Ringkasan Jumlah */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Box
            sx={(theme) => ({
              width: 44,
              height: 44,
              borderRadius: "13px",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: palette.light.bg,
              color: palette.light.color,
              ...theme.applyStyles("dark", {
                bgcolor: palette.dark.bg,
                color: palette.dark.color,
              }),
            })}
          >
            <AppIcon name={icon} size={23} />
          </Box>

          {metaLabel && (
            <Box
              component="span"
              sx={(theme) => ({
                display: "inline-flex",
                alignItems: "center",
                px: 1.25,
                py: 0.4,
                borderRadius: "999px",
                fontSize: "0.72rem",
                fontWeight: 600,
                color: "text.secondary",
                bgcolor: COLORS.light.bgArabicBox,
                ...theme.applyStyles("dark", {
                  bgcolor: COLORS.dark.bgArabicBox,
                }),
              })}
            >
              {metaLabel}
            </Box>
          )}
        </Stack>

        {/* Judul & Deskripsi Singkat */}
        <Box>
          <Typography
            variant="subtitle1"
            component="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1.02rem", sm: "1.08rem" },
              lineHeight: 1.25,
              letterSpacing: "-0.015em",
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5, fontSize: "0.84rem", lineHeight: 1.55 }}
          >
            {description}
          </Typography>
        </Box>
      </Stack>

      {/* Footer Minimalis: Preview Topik + Panah Halus */}
      <Stack
        direction="row"
        spacing={1.5}
        sx={{
          mt: 2,
          pt: 1.5,
          borderTop: 1,
          borderColor: "divider",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            fontSize: "0.75rem",
            lineHeight: 1.4,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            minWidth: 0,
          }}
        >
          {topicPreview}
        </Typography>

        <Box
          className="category-arrow"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            color: "text.secondary",
            flexShrink: 0,
            transition: "transform 160ms ease, color 160ms ease",
          }}
        >
          <AppIcon name="arrowRight" size={17} />
        </Box>
      </Stack>
    </Box>
  );
}
