"use client";

import { AppIcon, PageHeader } from "@/components/ui";

export function TasbihHeaderView() {
  return (
    <PageHeader
      centered
      badge="Tasbih Digital"
      badgeIcon={<AppIcon name="tasbih" size={16} />}
      title="Penghitung Dzikir Harian"
      description="Hitungan tersimpan otomatis di browser perangkatmu tanpa perlu login."
    />
  );
}
