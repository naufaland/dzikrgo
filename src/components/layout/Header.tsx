"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useColorScheme } from "@mui/material/styles";
import { useHydrated } from "@/lib/storage";
import { AppIcon, IconBadge } from "@/components/ui";
import { COLORS, RADII } from "@/theme/tokens";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/rutin", label: "Dzikir Rutin" },
  { href: "/doa", label: "Kumpulan Doa" },
  { href: "/momen", label: "Momen Hijriah" },
  { href: "/tasbih", label: "Tasbih" },
];

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const { mode, systemMode, setMode } = useColorScheme();

  const resolvedMode = mode === "system" ? systemMode : mode;
  const isDark = hydrated && resolvedMode === "dark";

  const handleToggleTheme = () => {
    setMode(resolvedMode === "dark" ? "light" : "dark");
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={(theme) => ({
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: COLORS.light.bgHeader,
        backdropFilter: "blur(12px)",
        ...theme.applyStyles("dark", {
          bgcolor: COLORS.dark.bgHeader,
        }),
      })}
    >
      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
        <Toolbar disableGutters sx={{ minHeight: 64, justifyContent: "space-between" }}>
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              textDecoration: "none",
              color: "text.primary",
            }}
          >
            <IconBadge size="md" variant="solid">
              <AppIcon name="brand" size={20} />
            </IconBadge>
            <Box sx={{ lineHeight: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.15 }}>
                DzikrGo
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11 }}>
                Doa &amp; Dzikir
              </Typography>
            </Box>
          </Box>

          <Stack
            component="nav"
            direction="row"
            spacing={0.5}
            aria-label="Navigasi utama"
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  size="small"
                  sx={(theme) => ({
                    px: 1.75,
                    py: 0.9,
                    borderRadius: RADII.md,
                    fontSize: "0.875rem",
                    color: active ? "primary.main" : "text.secondary",
                    bgcolor: active ? COLORS.light.primarySoft : "transparent",
                    "&:hover": {
                      bgcolor: COLORS.light.primarySoft,
                      color: active ? "primary.main" : "text.primary",
                    },
                    ...theme.applyStyles("dark", {
                      bgcolor: active ? COLORS.dark.primarySoft : "transparent",
                      "&:hover": {
                        bgcolor: COLORS.dark.primarySoft,
                        color: active ? "primary.main" : "text.primary",
                      },
                    }),
                  })}
                >
                  {link.label}
                </Button>
              );
            })}
          </Stack>

          <Tooltip title={isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap"}>
            <IconButton
              onClick={handleToggleTheme}
              aria-label={isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
              sx={{
                border: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
                borderRadius: RADII.md,
                width: 38,
                height: 38,
              }}
            >
              {isDark ? (
                <AppIcon name="sun" size={20} color={COLORS.dark.secondary} />
              ) : (
                <AppIcon name="moon" size={20} />
              )}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
