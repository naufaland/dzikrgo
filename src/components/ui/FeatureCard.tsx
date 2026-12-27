"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { AppIconName } from "@/theme/icons";
import {
  GRADIENT_SURFACES,
  RADII,
  type GradientSurfaceTone,
} from "@/theme/tokens";
import { AppIcon } from "./AppIcon";

export interface FeatureCardProps {
  href: string;
  tone: GradientSurfaceTone;
  icon: AppIconName;
  tagLabel: string;
  liveBadgeLabel?: string;
  title: string;
  description: string;
  footerStart?: ReactNode;
  ctaLabel: string;
  ctaIcon?: AppIconName;
  wide?: boolean;
}

export function FeatureCard({
  href,
  tone,
  icon,
  tagLabel,
  liveBadgeLabel,
  title,
  description,
  footerStart,
  ctaLabel,
  ctaIcon = "arrowRight",
  wide = false,
}: FeatureCardProps) {
  const surface = GRADIENT_SURFACES[tone];

  return (
    <Box
      component={Link}
      href={href}
      sx={(theme) => ({
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        minHeight: wide ? { xs: 215, sm: 185 } : { xs: 218, sm: 242 },
        p: { xs: 2.5, sm: 3 },
        borderRadius: RADII.xxl,
        overflow: "hidden",
        textDecoration: "none",
        color: "#ffffff",
        background: surface.lightGradient,
        border: "1px solid rgba(255, 255, 255, 0.22)",
        boxShadow: `${surface.lightShadow}, inset 0 1px 0 rgba(255, 255, 255, 0.3)`,
        transition:
          "transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, border-color 200ms ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: `${surface.lightHoverShadow}, inset 0 1px 0 rgba(255, 255, 255, 0.38)`,
        },
        "&:hover .dzikr-feature-cta": {
          transform: "translateX(2px)",
        },
        "&:active": {
          transform: "translateY(-1px) scale(0.992)",
        },
        "&:focus-visible": {
          outline: "3px solid",
          outlineColor: "primary.main",
          outlineOffset: "3px",
        },
        ...theme.applyStyles("dark", {
          background: surface.darkGradient,
          border: `1px solid ${surface.darkBorder}`,
          boxShadow: `${surface.darkShadow}, inset 0 1px 0 rgba(255, 255, 255, 0.1)`,
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: `${surface.darkHoverShadow}, inset 0 1px 0 rgba(255, 255, 255, 0.16)`,
          },
        }),
      })}
    >
      {/* Aura cahaya radial menyebar halus di pojok kanan atas */}
      <Box
        aria-hidden="true"
        sx={(theme) => ({
          pointerEvents: "none",
          position: "absolute",
          top: -110,
          right: -70,
          width: 320,
          height: 320,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 68%)",
          ...theme.applyStyles("dark", {
            background: `radial-gradient(circle, ${surface.darkGlow} 0%, rgba(0,0,0,0) 70%)`,
          }),
        })}
      />

      <Stack
        direction={wide ? { xs: "column", sm: "row" } : "column"}
        spacing={wide ? { xs: 2, sm: 3 } : 2}
        sx={{
          position: "relative",
          flex: 1,
          justifyContent: "space-between",
          alignItems: wide ? { xs: "stretch", sm: "center" } : "stretch",
        }}
      >
        <Stack spacing={1.75} sx={{ flex: 1, minWidth: 0 }}>
          {/* Baris Atas: Ikon Kaca + Tag + Badge Aktif */}
          <Stack
            direction="row"
            spacing={1.25}
            useFlexGap
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Box
              sx={(theme) => ({
                width: 46,
                height: 46,
                borderRadius: "13px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                bgcolor: "rgba(255, 255, 255, 0.18)",
                border: "1px solid rgba(255, 255, 255, 0.28)",
                boxShadow: "0 6px 14px rgba(0, 0, 0, 0.14)",
                backdropFilter: "blur(8px)",
                color: "#ffffff",
                ...theme.applyStyles("dark", {
                  bgcolor: "rgba(255, 255, 255, 0.15)",
                  border: "1px solid rgba(255, 255, 255, 0.26)",
                  color: surface.iconColorDark,
                }),
              })}
            >
              <AppIcon name={icon} size={24} />
            </Box>

            <Stack
              direction="row"
              spacing={0.75}
              useFlexGap
              sx={{ alignItems: "center", flexWrap: "wrap" }}
            >
              <Box
                component="span"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  px: 1.1,
                  py: 0.35,
                  borderRadius: "999px",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.02em",
                  bgcolor: "rgba(0, 0, 0, 0.18)",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                  color: "rgba(255, 255, 255, 0.94)",
                }}
              >
                {tagLabel}
              </Box>

              {liveBadgeLabel && (
                <Box
                  component="span"
                  sx={(theme) => ({
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.6,
                    px: 1,
                    py: 0.35,
                    borderRadius: "999px",
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    bgcolor: "#ffffff",
                    color: surface.ctaColorLight,
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.16)",
                    ...theme.applyStyles("dark", {
                      bgcolor: "rgba(255, 255, 255, 0.16)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      color: "#ffffff",
                      boxShadow: "none",
                    }),
                  })}
                >
                  <Box
                    component="span"
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      bgcolor: "currentColor",
                    }}
                  />
                  {liveBadgeLabel}
                </Box>
              )}
            </Stack>
          </Stack>

          {/* Judul & Deskripsi */}
          <Box sx={{ maxWidth: wide ? 520 : "100%" }}>
            <Typography
              variant="h6"
              component="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.2rem", sm: "1.3rem" },
                lineHeight: 1.25,
                letterSpacing: "-0.015em",
                color: "#ffffff",
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mt: 0.75,
                fontSize: "0.84rem",
                lineHeight: 1.55,
                color: "rgba(255, 255, 255, 0.84)",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {description}
            </Typography>
          </Box>
        </Stack>

        {/* Footer: Info/Progres + Pill CTA */}
        <Stack
          direction={wide ? { xs: "row", sm: "column" } : "row"}
          spacing={1.5}
          sx={{
            alignItems: wide ? { xs: "center", sm: "flex-end" } : "center",
            justifyContent: "space-between",
            pt: wide ? { xs: 1.5, sm: 0 } : 1.75,
            mt: wide ? 0 : "auto",
            borderTop: wide
              ? { xs: "1px solid rgba(255, 255, 255, 0.16)", sm: "none" }
              : "1px solid rgba(255, 255, 255, 0.16)",
            minWidth: wide ? { sm: 170 } : undefined,
          }}
        >
          {footerStart}

          <Box
            className="dzikr-feature-cta"
            sx={(theme) => ({
              display: "inline-flex",
              alignItems: "center",
              gap: 0.65,
              px: 1.75,
              py: 0.8,
              borderRadius: "999px",
              fontSize: "0.8rem",
              fontWeight: 700,
              whiteSpace: "nowrap",
              bgcolor: "#ffffff",
              color: surface.ctaColorLight,
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.16)",
              transition: "transform 180ms ease",
              ...theme.applyStyles("dark", {
                bgcolor: surface.ctaBgDark,
                color: surface.ctaColorDark,
              }),
            })}
          >
            <span>{ctaLabel}</span>
            <AppIcon name={ctaIcon} size={16} />
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
}
