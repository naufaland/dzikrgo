import { getAllCollections } from "@/lib/prayers";
import { HomeView } from "@/components/views/HomeView";

export default async function HomePage() {
  const collections = await getAllCollections();
  return <HomeView collections={collections} />;
}
