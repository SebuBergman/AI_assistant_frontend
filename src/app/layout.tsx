"use client";

import { Geist, Geist_Mono } from "next/font/google";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Brand tokens: see .claude/skills/brand-guidelines/SKILL.md
const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
    h3: { fontWeight: 700, letterSpacing: "-0.02em" },
    h6: { fontWeight: 500 },
    subtitle2: { fontWeight: 600 },
    body1: { lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#4F46E5", dark: "#4338CA", light: "#EEF0FF", contrastText: "#FFFFFF" },
        secondary: { main: "#0F766E", light: "#E6F6F4", contrastText: "#FFFFFF" },
        warning: { main: "#B45309", light: "#FEF3C7" },
        success: { main: "#15803D" },
        error: { main: "#B91C1C" },
        background: { default: "#FFFFFF", paper: "#F6F7FB" },
        text: { primary: "#14161F", secondary: "#5B6076", disabled: "#A3A8BC" },
        divider: "#E3E5EE",
      },
    },
    dark: {
      palette: {
        primary: { main: "#A5B4FC", dark: "#C7D2FE", light: "#1E2140", contrastText: "#0B0D14" },
        secondary: { main: "#5EEAD4", light: "#10302D", contrastText: "#0B0D14" },
        warning: { main: "#FBBF24", light: "#3A2A08" },
        success: { main: "#4ADE80" },
        error: { main: "#F87171" },
        background: { default: "#0B0D14", paper: "#141824" },
        text: { primary: "#ECEEF6", secondary: "#9AA0B8", disabled: "#5C627A" },
        divider: "#262B3B",
      },
    },
  },
  components: {
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: "none" } },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "inherit" },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 16 } },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 500 } },
    },
    MuiTooltip: {
      defaultProps: { arrow: true },
    },
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({
          backgroundColor: (theme.vars || theme).palette.background.default,
          border: `1px solid ${(theme.vars || theme).palette.divider}`,
          boxShadow: "0 8px 24px rgba(11, 13, 20, 0.12)",
          ...theme.applyStyles("dark", { boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)" }),
        }),
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: ({ theme }) => ({
          backgroundColor: (theme.vars || theme).palette.background.default,
          border: `1px solid ${(theme.vars || theme).palette.divider}`,
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: (theme.vars || theme).palette.background.default,
        }),
      },
    },
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <InitColorSchemeScript attribute="class" />
        <ThemeProvider theme={theme}>
          <CssBaseline enableColorScheme />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
