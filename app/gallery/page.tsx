import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { gallery } from "@/data/gallery";
import { content } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description: `${content.gallery.intro} Photos of ${siteConfig.name}.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader title={content.gallery.title} intro={content.gallery.intro} />
      <section className="section">
        <div className="container">
          <GalleryGrid images={gallery} />
        </div>
      </section>
    </>
  );
}
