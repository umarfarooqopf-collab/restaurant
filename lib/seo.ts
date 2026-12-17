import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetaInput = {
  title?: string;
  description?: string;
  path: string;
  image?: string;
};

/** Builds per-page metadata from config/site.ts */
export function pageMetadata({ title, description, path, image }: PageMetaInput): Metadata {
  const desc = description ?? siteConfig.seo.description;
  const ogImage = image ?? siteConfig.seo.ogImage;
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.seo.defaultTitle;
  return {
    title: title ?? { absolute: siteConfig.seo.defaultTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.name,
      title: fullTitle,
      description: desc,
      locale: siteConfig.seo.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
  };
}

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

/** schema.org Restaurant structured data */
export function restaurantJsonLd() {
  const a = siteConfig.address;
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.seo.description,
    url: siteConfig.url,
    logo: absolute(siteConfig.logo.src),
    image: absolute(siteConfig.seo.ogImage),
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    servesCuisine: siteConfig.cuisine,
    priceRange: siteConfig.priceRange,
    currenciesAccepted: siteConfig.currency.code,
    acceptsReservations: true,
    hasMenu: absolute("/menu"),
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(a.geo ? { geo: { "@type": "GeoCoordinates", latitude: a.geo.lat, longitude: a.geo.lng } } : {}),
    hasMap: siteConfig.address.mapLink || undefined,
    openingHoursSpecification: siteConfig.hours
      .filter((h) => h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
