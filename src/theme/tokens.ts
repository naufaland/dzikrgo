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

export const GRADIENT_SURFACES = {
  amber: {
    lightGradient:
      "linear-gradient(135deg, #b85b14 0%, #d9821e 56%, #8f410d 100%)",
    darkGradient:
      "linear-gradient(135deg, #3f2611 0%, #2d1c0f 56%, #1f1611 100%)",
    lightShadow: "0 14px 28px -12px rgba(184, 91, 20, 0.48)",
    lightHoverShadow: "0 22px 38px -12px rgba(184, 91, 20, 0.58)",
    darkShadow: "0 14px 28px -12px rgba(0, 0, 0, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(217, 130, 30, 0.25)",
    darkBorder: "rgba(245, 179, 88, 0.34)",
    darkGlow: "rgba(245, 179, 88, 0.24)",
    ctaColorLight: "#92400e",
    ctaBgDark: "#f5b858",
    ctaColorDark: "#1f1407",
    iconColorDark: "#f5c26b",
  },
  coral: {
    lightGradient:
      "linear-gradient(135deg, #9d3538 0%, #c75a45 55%, #73273a 100%)",
    darkGradient:
      "linear-gradient(135deg, #3c1c23 0%, #2b171d 55%, #1e1419 100%)",
    lightShadow: "0 14px 28px -12px rgba(157, 53, 56, 0.46)",
    lightHoverShadow: "0 22px 38px -12px rgba(157, 53, 56, 0.56)",
    darkShadow: "0 14px 28px -12px rgba(0, 0, 0, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(227, 128, 108, 0.24)",
    darkBorder: "rgba(235, 140, 122, 0.32)",
    darkGlow: "rgba(235, 140, 122, 0.22)",
    ctaColorLight: "#882930",
    ctaBgDark: "#f09986",
    ctaColorDark: "#241013",
    iconColorDark: "#f2a08d",
  },
  emerald: {
    lightGradient:
      "linear-gradient(135deg, #0d5748 0%, #147864 56%, #093d33 100%)",
    darkGradient:
      "linear-gradient(135deg, #133129 0%, #142521 56%, #131a19 100%)",
    lightShadow: "0 14px 28px -12px rgba(13, 87, 72, 0.48)",
    lightHoverShadow: "0 22px 38px -12px rgba(13, 87, 72, 0.58)",
    darkShadow: "0 14px 28px -12px rgba(0, 0, 0, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(77, 182, 147, 0.24)",
    darkBorder: "rgba(77, 182, 147, 0.34)",
    darkGlow: "rgba(77, 182, 147, 0.22)",
    ctaColorLight: "#0b473c",
    ctaBgDark: "#5bc2a0",
    ctaColorDark: "#0c1b16",
    iconColorDark: "#6ad1af",
  },
  indigo: {
    lightGradient:
      "linear-gradient(135deg, #27377d 0%, #3d52a8 56%, #1b2559 100%)",
    darkGradient:
      "linear-gradient(135deg, #1c2445 0%, #181e36 56%, #141724 100%)",
    lightShadow: "0 14px 28px -12px rgba(39, 55, 125, 0.48)",
    lightHoverShadow: "0 22px 38px -12px rgba(39, 55, 125, 0.58)",
    darkShadow: "0 14px 28px -12px rgba(0, 0, 0, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(143, 168, 248, 0.24)",
    darkBorder: "rgba(143, 168, 248, 0.34)",
    darkGlow: "rgba(143, 168, 248, 0.24)",
    ctaColorLight: "#212e6b",
    ctaBgDark: "#99b1fa",
    ctaColorDark: "#10162d",
    iconColorDark: "#a6bcff",
  },
  teal: {
    lightGradient:
      "linear-gradient(125deg, #135870 0%, #1d7a96 52%, #0e3f52 100%)",
    darkGradient:
      "linear-gradient(125deg, #142c38 0%, #14232c 52%, #131920 100%)",
    lightShadow: "0 14px 28px -12px rgba(19, 88, 112, 0.46)",
    lightHoverShadow: "0 22px 38px -12px rgba(19, 88, 112, 0.56)",
    darkShadow: "0 14px 28px -12px rgba(0, 0, 0, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(110, 193, 220, 0.24)",
    darkBorder: "rgba(110, 193, 220, 0.32)",
    darkGlow: "rgba(110, 193, 220, 0.22)",
    ctaColorLight: "#0f475c",
    ctaBgDark: "#74c8e3",
    ctaColorDark: "#0b1c24",
    iconColorDark: "#7fd2ec",
  },
} as const;

export type GradientSurfaceTone = keyof typeof GRADIENT_SURFACES;

export const RADII = {
  sm: "8px",
  md: "10px",
  lg: "12px",
  xl: "16px",
  xxl: "20px",
} as const;

export const CARD_SHADOW = {
  light: "0 4px 18px -10px rgba(15, 23, 20, 0.14)",
  lightHover: "0 12px 28px -12px rgba(15, 23, 20, 0.22)",
  dark: "0 6px 20px -10px rgba(0, 0, 0, 0.45)",
  darkHover: "0 14px 30px -12px rgba(0, 0, 0, 0.65)",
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
