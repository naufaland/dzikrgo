import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllCollections, getAllSearchablePrayers } from "@/lib/prayers";
import { PrayerSearchClient } from "@/components/prayers/PrayerSearchClient";
import { CollectionSkeleton } from "@/components/prayers/CollectionSkeleton";
import { DoaHeaderView } from "@/components/views/DoaHeaderView";
import type { PrayerCategory } from "@/types/prayer";

export const metadata: Metadata = {
  title: "Kumpulan Doa & Pencarian",
  description:
    "Cari doa aktivitas sehari-hari, doa situasional & kondisi hati, dzikir rutin, dan doa momen Hijriah.",
};

const VALID_CATEGORIES = new Set<PrayerCategory | "bookmarks">([
  "rutin",
  "aktivitas",
  "situasional",
  "ibadah_momen",
  "bookmarks",
]);

async function DoaHeaderSection() {
  const [collections, prayers] = await Promise.all([
    getAllCollections(),
    getAllSearchablePrayers(),
  ]);
  return (
    <DoaHeaderView
      totalPrayers={prayers.length}
      totalCollections={collections.length}
    />
  );
}

async function SearchDirectoryWrapper({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const [params, prayers] = await Promise.all([
    searchParams,
    getAllSearchablePrayers(),
  ]);

  const initialQuery = typeof params.q === "string" ? params.q : "";
  const rawCategory =
    typeof params.category === "string" ? params.category : "";
  const initialCategory = VALID_CATEGORIES.has(
    rawCategory as PrayerCategory | "bookmarks"
  )
    ? (rawCategory as PrayerCategory | "bookmarks")
    : "all";

  return (
    <PrayerSearchClient
      prayers={prayers}
      initialQuery={initialQuery}
      initialCategory={initialCategory}
    />
  );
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
