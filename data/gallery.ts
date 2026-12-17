/**
 * GALLERY — edit per client. Images live in /public/images/gallery.
 * The first `homePreviewCount` images (see data/content.ts) also appear on the home page.
 */
export type GalleryImage = {
  src: string;
  alt: string;
};

export const gallery: GalleryImage[] = [
  { src: "/images/gallery/dining-room.jpg", alt: "The main dining room in the evening" },
  { src: "/images/gallery/open-kitchen.jpg", alt: "Chefs working at the open kitchen" },
  { src: "/images/gallery/pizza-oven.jpg", alt: "Pizza baking in the wood-fired oven" },
  { src: "/images/gallery/bar.jpg", alt: "The bar with a selection of wines" },
  { src: "/images/gallery/terrace.jpg", alt: "Outdoor terrace seating" },
  { src: "/images/gallery/sharing-plates.jpg", alt: "A table of sharing plates" },
  { src: "/images/gallery/dessert.jpg", alt: "Dessert being plated" },
  { src: "/images/gallery/private-dining.jpg", alt: "Private dining room set for a party" },
];
