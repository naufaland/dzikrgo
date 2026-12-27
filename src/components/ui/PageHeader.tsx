"use client";

import Link from "next/link";
import type { ReactElement } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { AppIconName } from "@/theme/icons";
import { RADII } from "@/theme/tokens";
import { AppIcon } from "./AppIcon";

interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  badgeIcon?: ReactElement;
  badgeColor?: "primary" | "secondary";
  summaryLabel?: string;
  summaryIcon?: AppIconName;
  backHref?: string;
  backLabel?: string;
  centered?: boolean;
  mb?: number;
}

export function PageHeader({
  title,
  description,
  badge,
  badgeIcon,
  badgeColor = "primary",
  summaryLabel,
  summaryIcon,
  backHref,
  backLabel,
  centered = false,
  mb = 3,
}: PageHeaderProps) {
  return (
    <Stack
      spacing={1.25}
      sx={{
        mb,
        ...(centered
          ? { maxWidth: 560, mx: "auto", alignItems: "center", textAlign: "center" }
          : {}),
      }}
    >
      {backHref && backLabel && (
        <Box>
          <Button
            component={Link}
            href={backHref}
            size="small"
            color="inherit"
            startIcon={<AppIcon name="arrowLeft" size={16} />}
            sx={{
              px: 0.5,
              color: "text.secondary",
              "&:hover": { color: "primary.main" },
            }}
          >
            {backLabel}
          </Button>
        </Box>
      )}

      {badge && (
        <Box>
          <Chip
            size="small"
            icon={badgeIcon}
            label={badge}
            color={badgeColor}
            variant="outlined"
            sx={{ height: 26, fontSize: "0.74rem" }}
          />
        </Box>
      )}

      <Stack
        direction={{ xs: "column", sm: centered ? "column" : "row" }}
        spacing={1.5}
        sx={{
          width: "100%",
          alignItems: centered
            ? "center"
            : { xs: "flex-start", sm: "flex-end" },
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontSize: { xs: "1.65rem", sm: "2rem" },
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </Typography>

          {description && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 0.75,
                maxWidth: centered ? 520 : 580,
                lineHeight: 1.65,
              }}
            >
              {description}
            </Typography>
          )}
        </Box>

        {summaryLabel && (
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              px: 1.5,
              py: 0.75,
              borderRadius: RADII.md,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              color: "text.secondary",
              fontSize: "0.78rem",
              fontWeight: 600,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {summaryIcon && (
              <Box
                component="span"
                sx={{ display: "inline-flex", color: "primary.main" }}
              >
                <AppIcon name={summaryIcon} size={16} />
              </Box>
            )}
            <span>{summaryLabel}</span>
          </Box>
        )}
      </Stack>
    </Stack>
  );
}
