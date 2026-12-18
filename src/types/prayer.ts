export type PrayerCategory =
  | "rutin"
  | "aktivitas"
  | "situasional"
  | "ibadah_momen";

export interface CategoryMeta {
  key: PrayerCategory;
  title: string;
  shortTitle: string;
  description: string;
  hrefPrefix: "/rutin" | "/doa" | "/momen";
}

export interface PrayerCollection {
  id: string;
  category: PrayerCategory;
  slug: string;
  title: string;
  description: string;
  hijriMonth: number | null;
  sortOrder: number;
}

export interface PrayerItem {
  id: string;
  collectionSlug: string;
  slug: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  notes?: string | null;
  repeatCount: number;
  tags: string[];
  sortOrder: number;
}

export interface CollectionWithPrayers extends PrayerCollection {
  prayers: PrayerItem[];
}

export const CATEGORY_META: Record<PrayerCategory, CategoryMeta> = {
  rutin: {
    key: "rutin",
    title: "Dzikir Rutin",
    shortTitle: "Dzikir Rutin",
    description:
      "Dzikir pagi & petang, setelah shalat fardhu, sebelum tidur, dan kalimat thayyibah harian.",
    hrefPrefix: "/rutin",
  },
  aktivitas: {
    key: "aktivitas",
    title: "Doa Aktivitas Sehari-hari",
    shortTitle: "Aktivitas",
    description:
      "Doa harian dari bangun tidur, wudhu, makan, berpakaian, hingga keluar rumah dan safar.",
    hrefPrefix: "/doa",
  },
  situasional: {
    key: "situasional",
    title: "Doa Situasional & Kondisi Hati",
    shortTitle: "Situasional",
    description:
      "Doa saat gelisah, sakit, memohon kebaikan keluarga, menghadapi cuaca, hingga musibah.",
    hrefPrefix: "/doa",
  },
  ibadah_momen: {
    key: "ibadah_momen",
    title: "Ibadah Khusus & Momen Hijriah",
    shortTitle: "Momen Hijriah",
    description:
      "Doa shalat sunnah, bulan Rajab, Ramadan, hari raya, Arafah, dan awal bulan Hijriah.",
    hrefPrefix: "/momen",
  },
};

export function getCollectionHref(collection: Pick<PrayerCollection, "category" | "slug">): string {
  const prefix = CATEGORY_META[collection.category].hrefPrefix;
  return `${prefix}/${collection.slug}`;
}
