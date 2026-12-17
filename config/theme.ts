/**
 * ============================================================
 *  THEME — brand colours and shape. Edit per client.
 * ============================================================
 * These values become CSS variables (e.g. --color-primary) on
 * <html>. Every component reads colours ONLY through these
 * variables, so changing a value here restyles the whole site.
 *
 * Fonts are set in config/fonts.ts.
 */

export const theme = {
  colors: {
    /** Page background */
    background: "#f7f1e8",
    /** Cards, panels, inputs */
    surface: "#fffaf3",
    /** Main text */
    text: "#231d17",
    /** Secondary text */
    muted: "#6e6258",
    /** Lines and dividers */
    border: "#e3d8c9",
    /** Brand colour: buttons, links, highlights */
    primary: "#b8472f",
    /** Text on top of primary */
    primaryContrast: "#ffffff",
    /** Secondary brand colour: tags, small accents */
    accent: "#5d6b3c",
    /** Dark sections (footer, hero overlay) */
    dark: "#1c1814",
    /** Text on dark sections */
    darkText: "#f4ece0",
    /** Form success / error messages */
    success: "#2f7a4b",
    error: "#b3261e",
  },
  radius: {
    sm: "6px",
    md: "12px",
    lg: "20px",
    /** Buttons and tags. Use "999px" for pill shapes, "6px" for squarer. */
    pill: "999px",
  },
  /** Max content width */
  containerWidth: "1180px",
};

export type Theme = typeof theme;
