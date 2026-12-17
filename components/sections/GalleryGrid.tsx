import Image from "next/image";
import type { GalleryImage } from "@/data/gallery";
import styles from "./GalleryGrid.module.css";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  return (
    <ul className={styles.grid}>
      {images.map((img) => (
        <li key={img.src} className={styles.item}>
          <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 50vw, 25vw" className={styles.img} />
        </li>
      ))}
    </ul>
  );
}
