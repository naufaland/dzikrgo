"use client";

import { CircleDot } from "lucide-react";
import { PageHeader } from "@/components/ui";

export function TasbihHeaderView() {
  return (
    <PageHeader
      centered
      badge="Tasbih Digital"
      badgeIcon={<CircleDot size={14} />}
      title="Penghitung Dzikir Harian"
      description="Hitungan tersimpan otomatis di browser perangkatmu tanpa iklan dan tanpa perlu login."
    />
  );
}
