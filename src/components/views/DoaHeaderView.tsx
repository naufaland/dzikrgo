"use client";

import Link from "next/link";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { BookOpen } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { getCollectionHref, type PrayerCollection } from "@/types/prayer";

export function DoaHeaderView({
  collections,
}: {
  collections: PrayerCollection[];
}) {
  return (
    <Stack spacing={0} sx={{ mb: 3 }}>
      <PageHeader
        badge="Direktori Hisnul Muslim"
        badgeIcon={<BookOpen size={14} />}
        title="Kumpulan Doa & Pencarian Cepat"
        description="Temukan doa aktivitas sehari-hari, doa saat gelisah, sakit, hujan, hingga doa bulanan Hijriah dalam satu tempat bebas iklan."
      />

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap", mt: -1 }}>
        {collections.map((col) => (
          <Chip
            key={col.slug}
            component={Link}
            href={getCollectionHref(col)}
            label={col.title}
            clickable
            size="small"
            variant="outlined"
            sx={{ textDecoration: "none", bgcolor: "background.paper" }}
          />
        ))}
      </Stack>
    </Stack>
  );
}
