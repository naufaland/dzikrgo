import type { Metadata, Viewport } from "next";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/amiri/400.css";
import "@fontsource/amiri/700.css";
import { AppShellProvider } from "@/components/providers/AppShellProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DzikrGo — Dzikir, Doa Harian & Tasbih",
    template: "%s | DzikrGo",
  },
  description:
    "Kumpulan dzikir pagi-petang, dzikir setelah shalat, doa aktivitas & situasional (Hisnul Muslim), doa bulan Rajab & momen Hijriah, serta tasbih digital.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#111215" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="class" defaultMode="system" />
        <AppShellProvider>{children}</AppShellProvider>
      </body>
    </html>
  );
}
