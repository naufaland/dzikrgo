import type { Metadata } from "next";
import { TasbihCounter } from "@/components/tasbih/TasbihCounter";
import { TasbihHeaderView } from "@/components/views/TasbihHeaderView";

export const metadata: Metadata = {
  title: "Tasbih Digital",
  description:
    "Tasbih digital bebas iklan dengan preset kalimat thayyibah, target 33/99/100/bebas, getar, dan simpan otomatis di perangkat.",
};

export default function TasbihPage() {
  return (
    <>
      <TasbihHeaderView />
      <TasbihCounter />
    </>
  );
}
