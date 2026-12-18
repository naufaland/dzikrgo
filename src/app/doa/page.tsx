import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllCollections, getAllSearchablePrayers } from "@/lib/prayers";
import { PrayerSearchClient } from "@/components/prayers/PrayerSearchClient";
import { CollectionSkeleton } from "@/components/prayers/CollectionSkeleton";
import { DoaHeaderView } from "@/components/views/DoaHeaderView";

export const metadata: Metadata = {
  title: "Kumpulan Doa & Pencarian",
  description:
    "Cari doa aktivitas sehari-hari, doa situasional & kondisi hati, dzikir rutin, dan doa momen Hijriah.",
};

async function DoaHeaderSection() {
  const collections = await getAllCollections();
  const dailyAndSituational = collections.filter(
    (c) => c.category === "aktivitas" || c.category === "situasional"
  );
  return <DoaHeaderView collections={dailyAndSituational} />;
}

async function SearchDirectoryWrapper({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [params, prayers] = await Promise.all([
    searchParams,
    getAllSearchablePrayers(),
  ]);

  const initialQuery = typeof params.q === "string" ? params.q : "";

  return <PrayerSearchClient prayers={prayers} initialQuery={initialQuery} />;
}

export default function DoaDirectoryPage({ searchParams }: PageProps<"/doa">) {
  return (
    <>
      <Suspense fallback={null}>
        <DoaHeaderSection />
      </Suspense>
      <Suspense fallback={<CollectionSkeleton />}>
        <SearchDirectoryWrapper searchParams={searchParams} />
      </Suspense>
    </>
  );
}
