/**
 * ============================================================
 *  SITE CONFIG — edit this file for every new client.
 * ============================================================
 * Everything client-specific (name, contact details, address,
 * hours, social links, SEO) lives here. Components never
 * hardcode any of these values.
 *
 * Colours / radius  → config/theme.ts
 * Fonts             → config/fonts.ts
 * Page copy         → data/content.ts
 * Menu, testimonials, gallery, team, offers → data/*.ts
 */

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type OpeningHours = {
  /** Label shown on the site, e.g. "Mon – Thu" */
  label: string;
  /** Days covered by this row (used for SEO structured data) */
  days: DayOfWeek[];
  /** 24h format "HH:MM". Leave both empty strings for "Closed". */
  opens: string;
  closes: string;
};

/** Restaurant name, used in header, footer, SEO, emails */
const NAME = "Ember & Oak";
/** Town or neighbourhood, used in the default SEO title */
const CITY = "Springfield";

export const siteConfig = {
  name: NAME,
  /** Short line shown under the name / in the hero */
  tagline: "Wood-fired kitchen & neighbourhood table",
  /** Type of cuisine, used in SEO structured data */
  cuisine: ["Mediterranean", "Wood-fired", "Seasonal"],
  /** Price range for SEO structured data: $, $$, $$$ or $$$$ */
  priceRange: "$$",

  /**
   * Public URL of the live site, no trailing slash.
   * Set NEXT_PUBLIC_SITE_URL in .env for each deployment.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /**
   * Logo file in /public. SVG or PNG; width/height are the intrinsic size.
   * srcOnDark is used in the footer (dark background). Set it to the same
   * file as src if your logo works on both.
   */
  logo: {
    src: "/images/brand/logo.svg",
    srcOnDark: "/images/brand/logo-light.svg",
    alt: `${NAME} logo`,
    width: 176,
    height: 48,
  },
  /** Browser tab icon in /public (SVG, PNG or ICO) */
  favicon: "/images/brand/favicon.svg",

  contact: {
    /** Display format */
    phone: "+1 (555) 010-0123",
    /** Digits only with country code, used for tel: links */
    phoneHref: "+15550100123",
    email: "hello@example.com",
    /** WhatsApp number: digits only with country code, no + or spaces. Empty string hides the button. */
    whatsapp: "15550100123",
    /** Pre-filled WhatsApp message */
    whatsappMessage: "Hi! I'd like to make a booking.",
  },

  address: {
    street: "123 Market Street",
    city: CITY,
    region: "IL",
    postalCode: "62701",
    country: "US",
    /** Coordinates for SEO structured data (optional — set to null to omit) */
    geo: { lat: 39.7817, lng: -89.6501 } as { lat: number; lng: number } | null,
    /**
     * Google Maps "Share → Embed a map" src URL. If left empty,
     * an embed is generated from the address above.
     */
    mapEmbedUrl: "",
    /** Google Maps link for "Get directions". If empty, generated from the address. */
    mapLink: "",
  },

  hours: [
    { label: "Mon – Thu", days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "12:00", closes: "22:00" },
    { label: "Fri – Sat", days: ["Friday", "Saturday"], opens: "12:00", closes: "23:30" },
    { label: "Sunday", days: ["Sunday"], opens: "11:00", closes: "21:00" },
  ] satisfies OpeningHours[],

  /** Leave a value as empty string to hide that icon */
  social: {
    instagram: "https://instagram.com/example",
    facebook: "https://facebook.com/example",
    tiktok: "",
    x: "",
    youtube: "",
    tripadvisor: "",
  },

  currency: {
    /** Symbol shown before/after prices */
    symbol: "$",
    /** ISO code, used in SEO structured data */
    code: "USD",
    position: "before" as "before" | "after",
    /** Number of decimals to show */
    decimals: 2,
  },

  /** Main navigation. Remove a line to hide a page from the menu and sitemap. */
  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  /** Button in the header */
  navCta: { label: "Book a table", href: "/reservations" },

  /** Reservation form limits */
  reservations: {
    maxGuests: 12,
    /** Times offered in the reservation form */
    timeSlots: ["12:00", "12:30", "13:00", "13:30", "14:00", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
  },

  seo: {
    /** Default <title> for the home page */
    defaultTitle: `${NAME} — Wood-fired kitchen in ${CITY}`,
    /** Default meta description */
    description:
      `Seasonal, wood-fired cooking in the heart of ${CITY}. View our menu, book a table, or drop by for a glass of wine.`,
    keywords: ["restaurant", "wood-fired", CITY, "dinner", "book a table"],
    /** Default social sharing image in /public (1200×630 recommended) */
    ogImage: "/images/brand/og-image.jpg",
    /** BCP-47 language code */
    locale: "en_US",
    lang: "en",
  },
};

export type SiteConfig = typeof siteConfig;
