"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Paper from "@mui/material/Paper";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { AppIcon } from "@/components/ui";
import type { AppIconName } from "@/theme/icons";

const MOBILE_TABS: { href: string; label: string; icon: AppIconName }[] = [
  { href: "/", label: "Beranda", icon: "home" },
  { href: "/rutin", label: "Rutin", icon: "sun" },
  { href: "/doa", label: "Doa", icon: "book" },
  { href: "/momen", label: "Momen", icon: "calendar" },
  { href: "/tasbih", label: "Tasbih", icon: "tasbih" },
];

export function BottomNav() {
  const pathname = usePathname();

  const currentTab =
    MOBILE_TABS.find((t) =>
      t.href === "/"
        ? pathname === "/"
        : pathname === t.href || pathname.startsWith(`${t.href}/`)
    )?.href ?? "/";

  return (
    <Paper
      elevation={3}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        display: { xs: "block", md: "none" },
        borderTop: 1,
        borderColor: "divider",
        borderRadius: 0,
        pb: "env(safe-area-inset-bottom)",
      }}
    >
      <BottomNavigation
        showLabels
        value={currentTab}
        sx={{
          bgcolor: "background.paper",
          height: 64,
        }}
      >
        {MOBILE_TABS.map(({ href, label, icon }) => (
          <BottomNavigationAction
            key={href}
            component={Link}
            href={href}
            value={href}
            label={label}
            icon={<AppIcon name={icon} size={22} />}
            sx={{
              minWidth: 0,
              px: 0.5,
              "& .MuiBottomNavigationAction-label": {
                fontSize: "0.7rem",
                fontWeight: 600,
                mt: 0.4,
              },
            }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
