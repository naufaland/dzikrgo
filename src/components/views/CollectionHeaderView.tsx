"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowLeft } from "lucide-react";

interface CollectionHeaderViewProps {
  backHref: string;
  backLabel: string;
  badge?: string;
  title: string;
  description: string;
}

export function CollectionHeaderView({
  backHref,
  backLabel,
  badge,
  title,
  description,
}: CollectionHeaderViewProps) {
  return (
    <Stack spacing={1.5} sx={{ mb: 3 }}>
      <Box>
        <Button
          component={Link}
          href={backHref}
          size="small"
          color="inherit"
          startIcon={<ArrowLeft size={15} />}
          sx={{ px: 0.5, color: "text.secondary", "&:hover": { color: "primary.main" } }}
        >
          {backLabel}
        </Button>
      </Box>

      <Stack spacing={0.75}>
        {badge && (
          <Box>
            <Chip
              size="small"
              label={badge}
              color="secondary"
              variant="outlined"
              sx={{ height: 24, fontSize: "0.72rem" }}
            />
          </Box>
        )}
        <Typography variant="h4" component="h1" sx={{ fontSize: { xs: "1.6rem", sm: "2rem" } }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 660 }}>
          {description}
        </Typography>
      </Stack>
    </Stack>
  );
}
