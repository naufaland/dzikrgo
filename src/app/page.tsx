import { getAllCollections, getAllSearchablePrayers } from "@/lib/prayers";
import { HomeView } from "@/components/views/HomeView";
import type { PrayerCategory } from "@/types/prayer";

export default async function HomePage() {
  const [collections, prayers] = await Promise.all([
    getAllCollections(),
    getAllSearchablePrayers(),
  ]);

  const prayerCountByCategory: Record<PrayerCategory, number> = {
    rutin: 0,
    aktivitas: 0,
    situasional: 0,
    ibadah_momen: 0,
  };
  for (const p of prayers) {
    prayerCountByCategory[p.category] += 1;
  }

  return (
    <HomeView
      collections={collections}
      prayerCountByCategory={prayerCountByCategory}
    />
  );
}
