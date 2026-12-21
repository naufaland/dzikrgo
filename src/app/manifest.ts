import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DzikrGo — Dzikir, Doa & Tasbih",
    short_name: "DzikrGo",
    description:
      "Website kumpulan dzikir harian, doa aktivitas & situasional, doa momen bulan Hijriah (Rajab, Ramadan), dan tasbih digital.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f4",
    theme_color: "#0f5d4e",
    lang: "id",
  };
}
