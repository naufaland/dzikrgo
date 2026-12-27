import type { Metadata } from "next";
import {
  getAllSearchablePrayers,
  getCollectionsByCategory,
} from "@/lib/prayers";
import {
  RutinIndexView,
  type RoutinePrayerSummary,
} from "@/components/views/RutinIndexView";

export const metadata: Metadata = {
  title: "Dzikir Rutin",
  description:
    "Dzikir pagi, dzikir petang, dzikir setelah shalat fardhu, dzikir sebelum tidur, dan kalimat thayyibah harian.",
};

export default async function RutinIndexPage() {
  const [collections, allPrayers] = await Promise.all([
    getCollectionsByCategory("rutin"),
    getAllSearchablePrayers(),
  ]);

  const prayersByCollection: Record<string, RoutinePrayerSummary[]> = {};
  for (const p of allPrayers) {
    if (p.category !== "rutin") continue;
    if (!prayersByCollection[p.collectionSlug]) {
      prayersByCollection[p.collectionSlug] = [];
    }
    prayersByCollection[p.collectionSlug].push({
      slug: p.slug,
      repeatCount: p.repeatCount,
    });
  }

  return (
    <RutinIndexView
      collections={collections}
      prayersByCollection={prayersByCollection}
    />
  );
}
