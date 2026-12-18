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
  const collections = await getCollectionsByCategory("rutin");
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/rutin/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionWithPrayers(slug);
  if (!collection) return { title: "Dzikir Tidak Ditemukan" };
  return {
    title: collection.title,
    description: collection.description,
  };
}

async function RutinDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollectionWithPrayers(slug);

  if (!collection || collection.category !== "rutin") {
    notFound();
  }

  return (
    <>
      <CollectionHeaderView
        backHref="/rutin"
        backLabel="Kembali ke Dzikir Rutin"
        title={collection.title}
        description={collection.description}
      />
      <PrayerListClient
        collectionSlug={collection.slug}
        prayers={collection.prayers}
        enableRoutineCounter
      />
    </>
  );
}

export default function RutinDetailPage({
  params,
}: PageProps<"/rutin/[slug]">) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <RutinDetailContent params={params} />
    </Suspense>
  );
}
