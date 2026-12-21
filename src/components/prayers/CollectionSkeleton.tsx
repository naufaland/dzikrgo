"use client";

import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import { RADII } from "@/theme/tokens";

export function CollectionSkeleton() {
  return (
    <Stack spacing={3}>
      <Stack spacing={1}>
        <Skeleton variant="rounded" width={150} height={20} />
        <Skeleton variant="rounded" width={260} height={36} />
        <Skeleton variant="rounded" width="80%" height={20} />
      </Stack>
      <Skeleton variant="rounded" height={58} sx={{ borderRadius: RADII.lg }} />
      <Stack spacing={2}>
        <Skeleton variant="rounded" height={220} sx={{ borderRadius: RADII.xl }} />
        <Skeleton variant="rounded" height={220} sx={{ borderRadius: RADII.xl }} />
      </Stack>
    </Stack>
  );
}
