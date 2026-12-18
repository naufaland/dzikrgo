import type { Metadata } from "next";
import { getCollectionsByCategory } from "@/lib/prayers";
import { RutinIndexView } from "@/components/views/RutinIndexView";

export const metadata: Metadata = {
  title: "Dzikir Rutin",
  description:
    "Dzikir pagi, dzikir petang, dzikir setelah shalat fardhu, dzikir sebelum tidur, dan kalimat thayyibah harian.",
};

export default async function RutinIndexPage() {
  const collections = await getCollectionsByCategory("rutin");
  return <RutinIndexView collections={collections} />;
}
