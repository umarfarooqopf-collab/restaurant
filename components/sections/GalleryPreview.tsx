import { gallery } from "@/data/gallery";
import { content } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export function GalleryPreview() {
  const c = content.home.gallery;
  const images = gallery.slice(0, c.homePreviewCount);
  if (!images.length) return null;
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} cta={c.cta} />
        <GalleryGrid images={images} />
      </div>
    </section>
  );
}
