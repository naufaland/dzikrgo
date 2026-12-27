import type { Metadata } from "next";
import {
  getAllSearchablePrayers,
  getCollectionsByCategory,
} from "@/lib/prayers";
import { MomenIndexView } from "@/components/views/MomenIndexView";

export const metadata: Metadata = {
  title: "Ibadah Khusus & Momen Hijriah",
  description:
    "Kumpulan doa bulan Rajab, bulan Ramadan, shalat sunnah (Istikharah, Qunut, Dhuha, Tahajud), Hari Arafah, takbiran, dan awal bulan Hijriah.",
};

export default async function MomenIndexPage() {
  const [collections, allPrayers] = await Promise.all([
    getCollectionsByCategory("ibadah_momen"),
    getAllSearchablePrayers(),
  ]);

  const prayerCountBySlug: Record<string, number> = {};
  for (const p of allPrayers) {
    if (p.category !== "ibadah_momen") continue;
    prayerCountBySlug[p.collectionSlug] =
      (prayerCountBySlug[p.collectionSlug] ?? 0) + 1;
  }

  return (
    <MomenIndexView
      collections={collections}
      prayerCountBySlug={prayerCountBySlug}
    />
  );
}
