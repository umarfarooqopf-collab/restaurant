/**
 * ============================================================
 *  FONTS — edit per client.
 * ============================================================
 * Swap the imported Google Font names to change the typefaces.
 * Keep the `variable` names as they are: the stylesheet uses
 * --font-display for headings and --font-body for text.
 *
 * Browse fonts: https://fonts.google.com
 * Example: import { Playfair_Display, Lato } from "next/font/google";
 */
import { Fraunces, DM_Sans } from "next/font/google";

export const displayFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
