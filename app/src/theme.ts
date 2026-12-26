import { createMuiTheme, ThemeOptions } from "@material-ui/core"

// Every colour in the app comes from here.
export const palette = {
  velvet: "#1A0B12", // page background
  velvetRaised: "#2A131D", // panels
  ivory: "#F3E9D8", // text on velvet, and the paper of the cards
  ink: "#24121A", // text on cards
  muted: "#BCA79C", // secondary text on velvet
  mutedInk: "#75605A", // secondary text on cards
  candle: "#E8B45A", // main actions
  ruby: "#FF7A85", // red team
  turquoise: "#58C9C2", // blue team
  success: "#8CCB8A",
  successInk: "#2F7D46",
}

export const muted = palette.muted

export const titleFont = '"Markazi Text", "Vazirmatn FD", serif'
export const wordmarkFont = '"Noto Nastaliq Urdu", "Markazi Text", serif'
const bodyFont = '"Vazirmatn FD", Tahoma, sans-serif'

// Letter spacing pulls joined Persian letters apart, so it's always zero.
const unspaced = { letterSpacing: 0 }

const shared: ThemeOptions = {
  direction: "rtl",
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: bodyFont,
    h1: unspaced,
    h2: unspaced,
    h3: { ...unspaced, fontSize: "2.6rem" },
    h4: { ...unspaced, fontSize: "2.2rem" },
    h5: { ...unspaced, fontSize: "1.6rem" },
    h6: { ...unspaced, fontSize: "1.35rem" },
    subtitle1: unspaced,
    subtitle2: unspaced,
    body1: { ...unspaced, lineHeight: 1.9 },
    body2: { ...unspaced, lineHeight: 1.9 },
    button: { ...unspaced, fontWeight: 600, fontSize: "1rem" },
    caption: unspaced,
    overline: unspaced,
  },
}

export const theme = createMuiTheme({
  ...shared,
  palette: {
    type: "dark",
    primary: { main: palette.candle, contrastText: palette.velvet },
    secondary: { main: palette.ruby, contrastText: palette.velvet },
    background: { default: palette.velvet, paper: palette.velvetRaised },
    text: { primary: palette.ivory, secondary: palette.muted },
    divider: "rgba(243, 233, 216, 0.16)",
  },
  overrides: {
    MuiCssBaseline: {
      "@global": { body: { fontSize: "1rem", lineHeight: 1.9 } },
    },
    MuiPaper: {
      root: { border: "1px solid rgba(243, 233, 216, 0.08)" },
    },
    MuiOutlinedInput: {
      notchedOutline: { borderColor: "rgba(243, 233, 216, 0.3)" },
    },
    MuiButton: {
      contained: {
        backgroundColor: "rgba(243, 233, 216, 0.14)",
        color: palette.ivory,
        "&:hover": { backgroundColor: "rgba(243, 233, 216, 0.22)" },
      },
    },
    MuiSnackbarContent: {
      root: { backgroundColor: palette.ivory, color: palette.ink },
    },
    MuiFab: {
      root: {
        backgroundColor: palette.velvetRaised,
        border: "1px solid rgba(243, 233, 216, 0.3)",
        color: palette.ivory,
        "&:hover": { backgroundColor: "#3B1C2A" },
      },
    },
    MuiLink: { button: { font: "inherit", verticalAlign: "baseline" } },
  },
})

// The cards are ivory paper, so anything placed on them needs dark ink.
export const cardTheme = createMuiTheme({
  ...shared,
  palette: {
    type: "light",
    primary: { main: palette.ink },
    secondary: { main: "#B3293A" },
    error: { main: "#B3293A" },
    background: { default: palette.ivory, paper: palette.ivory },
    text: { primary: palette.ink, secondary: palette.mutedInk },
  },
})
