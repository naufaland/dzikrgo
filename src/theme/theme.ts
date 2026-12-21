import { createTheme } from "@mui/material/styles";
import { COLORS } from "@/theme/tokens";

export const dzikrTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: COLORS.light.primary,
          light: COLORS.light.primaryLight,
          dark: COLORS.light.primaryDark,
          contrastText: COLORS.light.primaryContrast,
        },
        secondary: {
          main: COLORS.light.secondary,
          contrastText: COLORS.light.secondaryContrast,
        },
        background: {
          default: COLORS.light.bgDefault,
          paper: COLORS.light.bgPaper,
        },
        text: {
          primary: COLORS.light.textPrimary,
          secondary: COLORS.light.textSecondary,
        },
        divider: COLORS.light.divider,
      },
    },
    dark: {
      palette: {
        primary: {
          main: COLORS.dark.primary,
          light: COLORS.dark.primaryLight,
          dark: COLORS.dark.primaryDark,
          contrastText: COLORS.dark.primaryContrast,
        },
        secondary: {
          main: COLORS.dark.secondary,
          contrastText: COLORS.dark.secondaryContrast,
        },
        background: {
          default: COLORS.dark.bgDefault,
          paper: COLORS.dark.bgPaper,
        },
        text: {
          primary: COLORS.dark.textPrimary,
          secondary: COLORS.dark.textSecondary,
        },
        divider: COLORS.dark.divider,
      },
    },
  },
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.015em" },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700, letterSpacing: "-0.015em" },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          transition: "background-color 180ms ease, color 180ms ease",
        },
      },
    },
    MuiCard: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 16,
          borderColor: (theme.vars || theme).palette.divider,
          backgroundImage: "none",
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          textTransform: "none",
          fontWeight: 600,
          borderColor: (theme.vars || theme).palette.divider,
          "&.Mui-selected": {
            backgroundColor: COLORS.light.primarySoft,
            color: (theme.vars || theme).palette.primary.main,
            "&:hover": {
              backgroundColor: COLORS.light.primarySoftHover,
            },
            ...theme.applyStyles("dark", {
              backgroundColor: COLORS.dark.primarySoft,
              "&:hover": {
                backgroundColor: COLORS.dark.primarySoftHover,
              },
            }),
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});
