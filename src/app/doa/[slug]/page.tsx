import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAllCollections, getCollectionWithPrayers } from "@/lib/prayers";
import { CATEGORY_META } from "@/types/prayer";
import { PrayerListClient } from "@/components/prayers/PrayerListClient";
import { CollectionSkeleton } from "@/components/prayers/CollectionSkeleton";
import { CollectionHeaderView } from "@/components/views/CollectionHeaderView";

export async function generateStaticParams() {
  const all = await getAllCollections();
  return all
    .filter((c) => c.category === "aktivitas" || c.category === "situasional")
    .map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/doa/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionWithPrayers(slug);
  if (!collection) return { title: "Doa Tidak Ditemukan" };
  return {
    title: collection.title,
    description: collection.description,
  };
}

async function DoaCollectionContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollectionWithPrayers(slug);

  if (
    !collection ||
    (collection.category !== "aktivitas" &&
      collection.category !== "situasional")
  ) {
    notFound();
  }

  return (
    <>
      <CollectionHeaderView
        backHref="/doa"
        backLabel="Kembali ke Kumpulan Doa"
        badge={CATEGORY_META[collection.category].title}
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

export default function DoaCollectionPage({
  params,
}: PageProps<"/doa/[slug]">) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <DoaCollectionContent params={params} />
    </Suspense>
  );
}
