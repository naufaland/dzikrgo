import type { ArabicFontSize } from "@/hooks/usePreferences";

export const COLORS = {
  light: {
    primary: "#0f5d4e",
    primaryLight: "#167d69",
    primaryDark: "#0b473c",
    primaryContrast: "#ffffff",
    primarySoft: "rgba(15, 93, 78, 0.09)",
    primarySoftHover: "rgba(15, 93, 78, 0.16)",
    primaryBorder: "rgba(15, 93, 78, 0.28)",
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
    // Muted Sage Green — tetap konsisten hijau tapi tenang & tidak menyilaukan mata
    primary: "#4db693",
    primaryLight: "#6ec8aa",
    primaryDark: "#3a9b7b",
    primaryContrast: "#0e1513",
    primarySoft: "rgba(77, 182, 147, 0.13)",
    primarySoftHover: "rgba(77, 182, 147, 0.21)",
    primaryBorder: "rgba(77, 182, 147, 0.3)",
    secondary: "#dfb76a",
    secondaryContrast: "#14120d",
    secondarySoft: "rgba(223, 183, 106, 0.15)",
    // Permukaan Charcoal Netral — card & background tidak lagi banjir warna hijau
    bgDefault: "#111215",
    bgPaper: "#181a1f",
    bgHeader: "rgba(17, 18, 21, 0.88)",
    bgArabicBox: "#1f2228",
    bgTasbihPad: "#1e2127",
    textPrimary: "#f2f0eb",
    textSecondary: "#9ca3af",
    divider: "#282c34",
    bannerGradient:
      "linear-gradient(125deg, #162420 0%, #182c26 52%, #15181e 100%)",
    bannerBorder: "rgba(77, 182, 147, 0.22)",
  },
  goldAccent: {
    text: "#f5d799",
    badgeBg: "rgba(223, 179, 98, 0.2)",
    badgeBorder: "rgba(223, 179, 98, 0.35)",
    badgeText: "#fef3c7",
    topLine:
      "linear-gradient(90deg, rgba(223,179,98,0.12) 0%, rgba(223,179,98,0.8) 50%, rgba(223,179,98,0.12) 100%)",
  },
  tones: {
    primary: {
      light: { color: "#0f5d4e", bg: "rgba(15, 93, 78, 0.1)" },
      dark: { color: "#5bc2a0", bg: "rgba(91, 194, 160, 0.14)" },
    },
    amber: {
      light: { color: "#b97319", bg: "rgba(217, 138, 43, 0.12)" },
      dark: { color: "#e6b05c", bg: "rgba(230, 176, 92, 0.14)" },
    },
    coral: {
      light: { color: "#b8503d", bg: "rgba(201, 96, 76, 0.11)" },
      dark: { color: "#e38c78", bg: "rgba(227, 140, 120, 0.14)" },
    },
    indigo: {
      light: { color: "#435cc4", bg: "rgba(79, 107, 217, 0.11)" },
      dark: { color: "#8fa8f8", bg: "rgba(143, 168, 248, 0.14)" },
    },
    sky: {
      light: { color: "#1d6f8a", bg: "rgba(29, 111, 138, 0.11)" },
      dark: { color: "#6ec1dc", bg: "rgba(110, 193, 220, 0.14)" },
    },
    gold: {
      light: { color: "#a97c2f", bg: "rgba(169, 124, 47, 0.12)" },
      dark: { color: "#dfb76a", bg: "rgba(223, 183, 106, 0.15)" },
    },
  },
} as const;

export type BadgeTone = keyof typeof COLORS.tones;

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
