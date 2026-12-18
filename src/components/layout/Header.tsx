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
import { Moon, Sun, Sparkles } from "lucide-react";
import { useHydrated } from "@/lib/storage";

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
        bgcolor: "rgba(250, 248, 244, 0.9)",
        backdropFilter: "blur(12px)",
        ...theme.applyStyles("dark", {
          bgcolor: "rgba(11, 20, 18, 0.9)",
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
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2.5,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sparkles size={18} />
            </Box>
            <Box sx={{ lineHeight: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.15 }}>
                DzikrGo
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11 }}>
                Bebas Iklan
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
                    borderRadius: 2.5,
                    fontSize: "0.875rem",
                    color: active ? "primary.main" : "text.secondary",
                    bgcolor: active ? "rgba(15, 93, 78, 0.1)" : "transparent",
                    "&:hover": {
                      bgcolor: "rgba(15, 93, 78, 0.08)",
                      color: active ? "primary.main" : "text.primary",
                    },
                    ...theme.applyStyles("dark", {
                      bgcolor: active ? "rgba(52, 211, 153, 0.16)" : "transparent",
                      "&:hover": {
                        bgcolor: "rgba(52, 211, 153, 0.12)",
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
                borderRadius: 2.5,
                width: 38,
                height: 38,
              }}
            >
              {isDark ? <Sun size={18} color="#dfb362" /> : <Moon size={18} />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
