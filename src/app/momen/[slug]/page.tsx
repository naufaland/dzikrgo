import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getCollectionsByCategory,
  getCollectionWithPrayers,
} from "@/lib/prayers";
import { PrayerListClient } from "@/components/prayers/PrayerListClient";
import { CollectionSkeleton } from "@/components/prayers/CollectionSkeleton";
import { CollectionHeaderView } from "@/components/views/CollectionHeaderView";

export async function generateStaticParams() {
  const collections = await getCollectionsByCategory("ibadah_momen");
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/momen/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionWithPrayers(slug);
  if (!collection) return { title: "Momen Tidak Ditemukan" };
  return {
    title: collection.title,
    description: collection.description,
  };
}

async function MomenDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollectionWithPrayers(slug);

  if (!collection || collection.category !== "ibadah_momen") {
    notFound();
  }

  return (
    <>
      <CollectionHeaderView
        backHref="/momen"
        backLabel="Kembali ke Ibadah & Momen Hijriah"
        badge={
          collection.hijriMonth
            ? `Momen Bulan Hijriah ke-${collection.hijriMonth}`
            : "Ibadah Khusus"
        }
        title={collection.title}
        description={collection.description}
      />
      <PrayerListClient
        collectionSlug={collection.slug}
        prayers={collection.prayers}
      />
    </>
  );
}

export default function MomenDetailPage({
  params,
}: PageProps<"/momen/[slug]">) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <MomenDetailContent params={params} />
    </Suspense>
  );
}
