import type { ArabicFontSize } from "@/hooks/usePreferences";

export const COLORS = {
  light: {
    primary: "#0f5d4e",
    primaryLight: "#167d69",
    primaryDark: "#0b473c",
    primaryContrast: "#ffffff",
    primarySoft: "rgba(15, 93, 78, 0.09)",
    primarySoftHover: "rgba(15, 93, 78, 0.16)",
    primaryBorder: "rgba(15, 93, 78, 0.3)",
    secondary: "#a97c2f",
    secondaryContrast: "#ffffff",
    secondarySoft: "rgba(169, 124, 47, 0.12)",
    bgDefault: "#faf8f4",
    bgPaper: "#ffffff",
    bgHeader: "rgba(250, 248, 244, 0.9)",
    bgArabicBox: "#f4f1ea",
    bgTasbihPad: "#f6f3ec",
    textPrimary: "#18231f",
    textSecondary: "#53645d",
    divider: "#e5dfd2",
    bannerGradient:
      "linear-gradient(125deg, #0d5245 0%, #116857 52%, #0a3e34 100%)",
    bannerBorder: "rgba(15, 93, 78, 0.25)",
  },
  dark: {
    primary: "#34d399",
    primaryLight: "#6ee7b7",
    primaryDark: "#10b981",
    primaryContrast: "#0b1412",
    primarySoft: "rgba(52, 211, 153, 0.14)",
    primarySoftHover: "rgba(52, 211, 153, 0.22)",
    primaryBorder: "rgba(52, 211, 153, 0.3)",
    secondary: "#dfb362",
    secondaryContrast: "#0b1412",
    secondarySoft: "rgba(223, 179, 98, 0.16)",
    bgDefault: "#0b1412",
    bgPaper: "#12201c",
    bgHeader: "rgba(11, 20, 18, 0.9)",
    bgArabicBox: "rgba(255, 255, 255, 0.04)",
    bgTasbihPad: "rgba(52, 211, 153, 0.08)",
    textPrimary: "#f2efe9",
    textSecondary: "#a3b3ad",
    divider: "#233a34",
    bannerGradient:
      "linear-gradient(125deg, #102a24 0%, #14362d 55%, #0c1f1a 100%)",
    bannerBorder: "rgba(52, 211, 153, 0.22)",
  },
  goldAccent: {
    text: "#f5d799",
    badgeBg: "rgba(223, 179, 98, 0.22)",
    badgeBorder: "rgba(223, 179, 98, 0.35)",
    badgeText: "#fef3c7",
    topLine:
      "linear-gradient(90deg, rgba(223,179,98,0.15) 0%, rgba(223,179,98,0.85) 50%, rgba(223,179,98,0.15) 100%)",
  },
} as const;

export const RADII = {
  sm: "8px",
  md: "10px",
  lg: "12px",
  xl: "16px",
} as const;

export const ARABIC_TYPOGRAPHY: Record<
  ArabicFontSize,
  { xs: string; sm: string; lineHeight: number }
> = {
  sm: { xs: "1.5rem", sm: "1.65rem", lineHeight: 2.2 },
  md: { xs: "1.8rem", sm: "2rem", lineHeight: 2.3 },
  lg: { xs: "2.05rem", sm: "2.35rem", lineHeight: 2.35 },
  xl: { xs: "2.35rem", sm: "2.7rem", lineHeight: 2.4 },
};
