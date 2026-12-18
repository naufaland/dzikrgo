import { cacheLife } from "next/cache";
import { SEED_COLLECTIONS, SEED_PRAYERS } from "@/data/seed-prayers";
import {
  createServerSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import type {
  CollectionWithPrayers,
  PrayerCategory,
  PrayerCollection,
  PrayerItem,
} from "@/types/prayer";

interface DbCollectionRow {
  id: string;
  category: PrayerCategory;
  slug: string;
  title: string;
  description: string;
  hijri_month: number | null;
  sort_order: number;
}

interface DbPrayerRow {
  id: string;
  collection_id: string;
  slug: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  notes: string | null;
  repeat_count: number;
  tags: string[] | null;
  sort_order: number;
}

function mapCollection(row: DbCollectionRow): PrayerCollection {
  return {
    id: row.id,
    category: row.category,
    slug: row.slug,
    title: row.title,
    description: row.description,
    hijriMonth: row.hijri_month,
    sortOrder: row.sort_order,
  };
}

function mapPrayer(row: DbPrayerRow, collectionSlug: string): PrayerItem {
  return {
    id: row.id,
    collectionSlug,
    slug: row.slug,
    title: row.title,
    arabic: row.arabic,
    transliteration: row.transliteration,
    translation: row.translation,
    reference: row.reference,
    notes: row.notes,
    repeatCount: row.repeat_count,
    tags: row.tags ?? [],
    sortOrder: row.sort_order,
  };
}

export async function getAllCollections(): Promise<PrayerCollection[]> {
  "use cache";
  cacheLife("prayers");

  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return [...SEED_COLLECTIONS].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  const { data, error } = await supabase
    .from("prayer_collections")
    .select("id, category, slug, title, description, hijri_month, sort_order")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return [...SEED_COLLECTIONS].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  return (data as DbCollectionRow[]).map(mapCollection);
}

export async function getCollectionsByCategory(
  category: PrayerCategory
): Promise<PrayerCollection[]> {
  const all = await getAllCollections();
  return all
    .filter((c) => c.category === category)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getCollectionWithPrayers(
  slug: string
): Promise<CollectionWithPrayers | null> {
  "use cache";
  cacheLife("prayers");

  const supabase = createServerSupabaseClient();
  if (supabase) {
    const { data: colRow, error: colErr } = await supabase
      .from("prayer_collections")
      .select("id, category, slug, title, description, hijri_month, sort_order")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (!colErr && colRow) {
      const collection = mapCollection(colRow as DbCollectionRow);
      const { data: prayerRows, error: prayerErr } = await supabase
        .from("prayers")
        .select(
          "id, collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order"
        )
        .eq("collection_id", collection.id)
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (!prayerErr && prayerRows) {
        return {
          ...collection,
          prayers: (prayerRows as DbPrayerRow[]).map((p) =>
            mapPrayer(p, collection.slug)
          ),
        };
      }
    }
  }

  const localCollection = SEED_COLLECTIONS.find((c) => c.slug === slug);
  if (!localCollection) return null;

  const localPrayers = SEED_PRAYERS.filter(
    (p) => p.collectionSlug === slug
  ).sort((a, b) => a.sortOrder - b.sortOrder);

  return {
    ...localCollection,
    prayers: localPrayers,
  };
}

export interface SearchablePrayer extends PrayerItem {
  collectionTitle: string;
  category: PrayerCategory;
}

export async function getAllSearchablePrayers(): Promise<SearchablePrayer[]> {
  "use cache";
  cacheLife("prayers");

  const collections = await getAllCollections();
  const colById = new Map(collections.map((c) => [c.id, c]));
  const colBySlug = new Map(collections.map((c) => [c.slug, c]));

  const supabase = createServerSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("prayers")
      .select(
        "id, collection_id, slug, title, arabic, transliteration, translation, reference, notes, repeat_count, tags, sort_order"
      )
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (!error && data && data.length > 0) {
      return (data as DbPrayerRow[])
        .map((row) => {
          const col = colById.get(row.collection_id);
          if (!col) return null;
          return {
            ...mapPrayer(row, col.slug),
            collectionTitle: col.title,
            category: col.category,
          };
        })
        .filter((item): item is SearchablePrayer => item !== null);
    }
  }

  return SEED_PRAYERS.map((p) => {
    const col = colBySlug.get(p.collectionSlug);
    return {
      ...p,
      collectionTitle: col?.title ?? p.collectionSlug,
      category: col?.category ?? "aktivitas",
    };
  });
}

export function getActiveDataSource(): "supabase" | "local" {
  return isSupabaseConfigured() ? "supabase" : "local";
}
