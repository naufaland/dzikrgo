"use client";

import { PageHeader } from "@/components/ui";

interface DoaHeaderViewProps {
  totalPrayers: number;
  totalCollections: number;
}

export function DoaHeaderView({
  totalPrayers,
  totalCollections,
}: DoaHeaderViewProps) {
  return (
    <PageHeader
      title="Kumpulan Doa"
      description="Cari bacaan doa berdasarkan judul, arti, atau situasi yang sedang dialami."
      summaryLabel={`${totalPrayers} Doa • ${totalCollections} Topik`}
      summaryIcon="book"
      mb={2.5}
    />
  );
}
