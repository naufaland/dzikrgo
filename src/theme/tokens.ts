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
    // Refined Emerald & Champagne Gold di atas permukaan Obsidian-Zinc netral
    primary: "#3ec99b",
    primaryLight: "#65d9b2",
    primaryDark: "#2ca87e",
    primaryContrast: "#091310",
    primarySoft: "rgba(62, 201, 155, 0.12)",
    primarySoftHover: "rgba(62, 201, 155, 0.2)",
    primaryBorder: "rgba(62, 201, 155, 0.28)",
    secondary: "#e5be73",
    secondaryContrast: "#161109",
    secondarySoft: "rgba(229, 190, 115, 0.14)",
    // Permukaan Obsidian-Zinc netral — kontras lapisan rapi tanpa warna keruh
    bgDefault: "#0b0c0e",
    bgPaper: "#141518",
    bgHeader: "rgba(11, 12, 14, 0.85)",
    bgArabicBox: "#1b1d22",
    bgTasbihPad: "#1b1d22",
    textPrimary: "#f4f4f5",
    textSecondary: "#a1a1aa",
    divider: "#24262d",
    bannerGradient:
      "linear-gradient(125deg, #0b5244 0%, #106c59 52%, #083930 100%)",
    bannerBorder: "rgba(74, 222, 178, 0.3)",
  },
  goldAccent: {
    text: "#f5d799",
    badgeBg: "rgba(229, 190, 115, 0.16)",
    badgeBorder: "rgba(229, 190, 115, 0.34)",
    badgeText: "#f6dfa8",
    topLine:
      "linear-gradient(90deg, rgba(229,190,115,0.08) 0%, rgba(229,190,115,0.72) 50%, rgba(229,190,115,0.08) 100%)",
  },
  tones: {
    primary: {
      light: { color: "#0f5d4e", bg: "rgba(15, 93, 78, 0.1)" },
      dark: { color: "#4fd4a8", bg: "rgba(62, 201, 155, 0.13)" },
    },
    amber: {
      light: { color: "#b97319", bg: "rgba(217, 138, 43, 0.12)" },
      dark: { color: "#ebb963", bg: "rgba(235, 185, 99, 0.13)" },
    },
    coral: {
      light: { color: "#b8503d", bg: "rgba(201, 96, 76, 0.11)" },
      dark: { color: "#ea8d7f", bg: "rgba(234, 141, 127, 0.13)" },
    },
    indigo: {
      light: { color: "#435cc4", bg: "rgba(79, 107, 217, 0.11)" },
      dark: { color: "#93aaf8", bg: "rgba(147, 170, 248, 0.14)" },
    },
    sky: {
      light: { color: "#1d6f8a", bg: "rgba(29, 111, 138, 0.11)" },
      dark: { color: "#6ec3de", bg: "rgba(110, 195, 222, 0.13)" },
    },
    gold: {
      light: { color: "#a97c2f", bg: "rgba(169, 124, 47, 0.12)" },
      dark: { color: "#e5be73", bg: "rgba(229, 190, 115, 0.14)" },
    },
  },
} as const;

export type BadgeTone = keyof typeof COLORS.tones;

export const GRADIENT_SURFACES = {
  amber: {
    lightGradient:
      "linear-gradient(135deg, #b85b14 0%, #d9821e 56%, #8f410d 100%)",
    darkGradient:
      "linear-gradient(135deg, #9a4a10 0%, #b86214 52%, #6e310a 100%)",
    lightShadow: "0 14px 28px -12px rgba(184, 91, 20, 0.48)",
    lightHoverShadow: "0 22px 38px -12px rgba(184, 91, 20, 0.58)",
    darkShadow: "0 14px 30px -12px rgba(154, 74, 16, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(184, 98, 20, 0.5)",
    darkBorder: "rgba(251, 191, 98, 0.38)",
    darkGlow: "rgba(251, 191, 98, 0.2)",
    ctaColorLight: "#92400e",
    ctaBgDark: "#fff7ed",
    ctaColorDark: "#7c2d12",
    iconColorDark: "#ffffff",
  },
  coral: {
    lightGradient:
      "linear-gradient(135deg, #9d3538 0%, #c75a45 55%, #73273a 100%)",
    darkGradient:
      "linear-gradient(135deg, #8f2d38 0%, #b5434c 52%, #631e2c 100%)",
    lightShadow: "0 14px 28px -12px rgba(157, 53, 56, 0.46)",
    lightHoverShadow: "0 22px 38px -12px rgba(157, 53, 56, 0.56)",
    darkShadow: "0 14px 30px -12px rgba(143, 45, 56, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(181, 67, 76, 0.5)",
    darkBorder: "rgba(251, 146, 156, 0.36)",
    darkGlow: "rgba(251, 146, 156, 0.18)",
    ctaColorLight: "#882930",
    ctaBgDark: "#fff1f2",
    ctaColorDark: "#881337",
    iconColorDark: "#ffffff",
  },
  emerald: {
    lightGradient:
      "linear-gradient(135deg, #0d5748 0%, #147864 56%, #093d33 100%)",
    darkGradient:
      "linear-gradient(135deg, #0b5d4c 0%, #107a64 52%, #083f34 100%)",
    lightShadow: "0 14px 28px -12px rgba(13, 87, 72, 0.48)",
    lightHoverShadow: "0 22px 38px -12px rgba(13, 87, 72, 0.58)",
    darkShadow: "0 14px 30px -12px rgba(11, 93, 76, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(16, 122, 100, 0.5)",
    darkBorder: "rgba(74, 222, 178, 0.35)",
    darkGlow: "rgba(74, 222, 178, 0.18)",
    ctaColorLight: "#0b473c",
    ctaBgDark: "#ecfdf5",
    ctaColorDark: "#064e3b",
    iconColorDark: "#ffffff",
  },
  indigo: {
    lightGradient:
      "linear-gradient(135deg, #27377d 0%, #3d52a8 56%, #1b2559 100%)",
    darkGradient:
      "linear-gradient(135deg, #2b3d8f 0%, #3b52b8 52%, #1d2963 100%)",
    lightShadow: "0 14px 28px -12px rgba(39, 55, 125, 0.48)",
    lightHoverShadow: "0 22px 38px -12px rgba(39, 55, 125, 0.58)",
    darkShadow: "0 14px 30px -12px rgba(43, 61, 143, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(59, 82, 184, 0.5)",
    darkBorder: "rgba(147, 173, 255, 0.38)",
    darkGlow: "rgba(147, 173, 255, 0.2)",
    ctaColorLight: "#212e6b",
    ctaBgDark: "#eef2ff",
    ctaColorDark: "#1e1b4b",
    iconColorDark: "#ffffff",
  },
  teal: {
    lightGradient:
      "linear-gradient(125deg, #135870 0%, #1d7a96 52%, #0e3f52 100%)",
    darkGradient:
      "linear-gradient(125deg, #0f5675 0%, #167299 52%, #0b3c54 100%)",
    lightShadow: "0 14px 28px -12px rgba(19, 88, 112, 0.46)",
    lightHoverShadow: "0 22px 38px -12px rgba(19, 88, 112, 0.56)",
    darkShadow: "0 14px 30px -12px rgba(15, 86, 117, 0.55)",
    darkHoverShadow: "0 22px 38px -10px rgba(22, 114, 153, 0.5)",
    darkBorder: "rgba(103, 212, 245, 0.35)",
    darkGlow: "rgba(103, 212, 245, 0.18)",
    ctaColorLight: "#0f475c",
    ctaBgDark: "#f0f9ff",
    ctaColorDark: "#0c4a6e",
    iconColorDark: "#ffffff",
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
