"use client";

import { Icon } from "@iconify/react";
import { APP_ICONS, type AppIconName } from "@/theme/icons";

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: string;
}

export function AppIcon({ name, size = 18, color }: AppIconProps) {
  return (
    <Icon
      icon={APP_ICONS[name]}
      width={size}
      height={size}
      color={color}
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0 }}
    />
  );
}
