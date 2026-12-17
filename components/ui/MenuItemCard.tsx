import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { TagBadge } from "@/components/ui/TagBadge";
import styles from "./MenuItemCard.module.css";

export function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className={`${styles.card} ${item.image ? "" : styles.noImage}`}>
      {item.image && (
        <div className={styles.media}>
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={styles.img}
          />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <h3 className={styles.name}>{item.name}</h3>
          <span className={styles.price}>{formatPrice(item.price)}</span>
        </div>
        <p className={styles.desc}>{item.description}</p>
        {item.tags && item.tags.length > 0 && (
          <div className={styles.tags}>
            {item.tags.map((t) => (
              <TagBadge key={t} tag={t} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
