"use client";

import { PageHeader } from "@/components/ui";

interface CollectionHeaderViewProps {
  backHref: string;
  backLabel: string;
  badge?: string;
  title: string;
  description: string;
}

export function CollectionHeaderView({
  backHref,
  backLabel,
  badge,
  title,
  description,
}: CollectionHeaderViewProps) {
  return (
    <PageHeader
      backHref={backHref}
      backLabel={backLabel}
      badge={badge}
      badgeColor="secondary"
      title={title}
      description={description}
    />
  );
}
