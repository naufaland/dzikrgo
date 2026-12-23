"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { AppIcon } from "./AppIcon";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionHref?: string;
  actionLabel?: string;
}

export function SectionHeader({
  title,
  subtitle,
  actionHref,
  actionLabel,
}: SectionHeaderProps) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{ justifyContent: "space-between", alignItems: "flex-end" }}
    >
      <Box>
        <Typography variant="h6" sx={{ fontSize: { xs: "1.05rem", sm: "1.15rem" } }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
            {subtitle}
          </Typography>
        )}
      </Box>

      {actionHref && actionLabel && (
        <Button
          component={Link}
          href={actionHref}
          size="small"
          endIcon={<AppIcon name="arrowRight" size={15} />}
          sx={{ flexShrink: 0 }}
        >
          {actionLabel}
        </Button>
      )}
    </Stack>
  );
}
