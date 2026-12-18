import type { Metadata } from "next";
import { getCollectionsByCategory } from "@/lib/prayers";
import { MomenIndexView } from "@/components/views/MomenIndexView";

export const metadata: Metadata = {
  title: "Ibadah Khusus & Momen Hijriah",
  description:
    "Kumpulan doa bulan Rajab, bulan Ramadan, shalat sunnah (Istikharah, Qunut, Dhuha, Tahajud), Hari Arafah, takbiran, dan awal bulan Hijriah.",
};

export default async function MomenIndexPage() {
  const collections = await getCollectionsByCategory("ibadah_momen");
  return <MomenIndexView collections={collections} />;
}
