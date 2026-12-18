"use client";

import type { ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { dzikrTheme } from "@/theme/theme";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";

export function AppShellProvider({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ key: "dzikrgo" }}>
      <ThemeProvider theme={dzikrTheme} defaultMode="light">
        <CssBaseline />
        <Box
          sx={{
            minHeight: "100dvh",
            display: "flex",
            flexDirection: "column",
            bgcolor: "background.default",
            color: "text.primary",
          }}
        >
          <Header />
          <Container
            component="main"
            maxWidth="md"
            sx={{
              flex: 1,
              pt: { xs: 2.5, sm: 3.5 },
              pb: { xs: 11, md: 6 },
              px: { xs: 2, sm: 3 },
            }}
          >
            {children}
          </Container>
          <Box
            component="footer"
            sx={{
              display: { xs: "none", md: "block" },
              borderTop: 1,
              borderColor: "divider",
              py: 3,
              textAlign: "center",
            }}
          >
            <Typography variant="caption" color="text.secondary">
              DzikrGo — Dzikir &amp; Doa Harian Bebas Iklan • Rujukan Hisnul Muslim
            </Typography>
          </Box>
          <BottomNav />
        </Box>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
