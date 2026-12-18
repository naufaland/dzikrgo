"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { BookOpen } from "lucide-react";
import { getCollectionHref, type PrayerCollection } from "@/types/prayer";

export function DoaHeaderView({
  collections,
}: {
  collections: PrayerCollection[];
}) {
  return (
    <Stack spacing={2.5} sx={{ mb: 3 }}>
      <Stack spacing={1}>
        <Box>
          <Chip
            size="small"
            icon={<BookOpen size={14} />}
            label="Direktori Hisnul Muslim"
            color="primary"
            variant="outlined"
          />
        </Box>
        <Typography variant="h4" component="h1" sx={{ fontSize: { xs: "1.6rem", sm: "2rem" } }}>
          Kumpulan Doa &amp; Pencarian Cepat
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 660 }}>
          Temukan doa aktivitas sehari-hari, doa saat gelisah, sakit, hujan, hingga doa bulanan Hijriah dalam satu tempat bebas iklan.
        </Typography>
      </Stack>

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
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
