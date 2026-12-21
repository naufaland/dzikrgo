"use client";

import Link from "next/link";
import type { ReactElement } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  badgeIcon?: ReactElement;
  badgeColor?: "primary" | "secondary";
  backHref?: string;
  backLabel?: string;
  centered?: boolean;
}

export function PageHeader({
  title,
  description,
  badge,
  badgeIcon,
  badgeColor = "primary",
  backHref,
  backLabel,
  centered = false,
}: PageHeaderProps) {
  return (
    <Stack
      spacing={1.25}
      sx={{
        mb: 3,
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
            startIcon={<ArrowLeft size={15} />}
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

      <Typography
        variant="h4"
        component="h1"
        sx={{ fontSize: { xs: "1.6rem", sm: "2rem" }, lineHeight: 1.25 }}
      >
        {title}
      </Typography>

      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: centered ? 520 : 660, lineHeight: 1.65 }}
        >
          {description}
        </Typography>
      )}
    </Stack>
  );
}
