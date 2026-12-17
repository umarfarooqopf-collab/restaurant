import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { theme } from "@/config/theme";
import { bodyFont, displayFont } from "@/config/fonts";
import { themeToCss } from "@/lib/theme";
import { pageMetadata, restaurantJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata({ path: "/" }),
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  keywords: siteConfig.seo.keywords,
  applicationName: siteConfig.name,
  icons: { icon: siteConfig.favicon },
};

export const viewport: Viewport = {
  themeColor: theme.colors.background,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = JSON.stringify(restaurantJsonLd()).replace(/</g, "\\u003c");
  return (
    <html lang={siteConfig.seo.lang} className={`${displayFont.variable} ${bodyFont.variable}`}>
      <head>
        <style>{themeToCss()}</style>
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
