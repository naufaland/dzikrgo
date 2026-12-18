import { createTheme } from "@mui/material/styles";

export const dzikrTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#0f5d4e",
          light: "#167d69",
          dark: "#0b473c",
          contrastText: "#ffffff",
        },
        secondary: {
          main: "#a97c2f",
          contrastText: "#ffffff",
        },
        background: {
          default: "#faf8f4",
          paper: "#ffffff",
        },
        text: {
          primary: "#18231f",
          secondary: "#53645d",
        },
        divider: "#e5dfd2",
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#34d399",
          light: "#6ee7b7",
          dark: "#10b981",
          contrastText: "#0b1412",
        },
        secondary: {
          main: "#dfb362",
          contrastText: "#0b1412",
        },
        background: {
          default: "#0b1412",
          paper: "#12201c",
        },
        text: {
          primary: "#f2efe9",
          secondary: "#a3b3ad",
        },
        divider: "#233a34",
      },
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
    h1: { fontWeight: 700, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.015em" },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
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
          borderRadius: 22,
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
          borderRadius: 12,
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
          borderRadius: 10,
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
            backgroundColor: "rgba(15, 93, 78, 0.12)",
            color: (theme.vars || theme).palette.primary.main,
            "&:hover": {
              backgroundColor: "rgba(15, 93, 78, 0.18)",
            },
            ...theme.applyStyles("dark", {
              backgroundColor: "rgba(52, 211, 153, 0.18)",
              "&:hover": {
                backgroundColor: "rgba(52, 211, 153, 0.26)",
              },
            }),
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,
        },
      },
    },
  },
});
