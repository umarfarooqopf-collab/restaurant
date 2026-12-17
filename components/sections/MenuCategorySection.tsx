import type { MenuCategory } from "@/data/menu";
import { MenuItemCard } from "@/components/ui/MenuItemCard";
import styles from "./Menu.module.css";

export function MenuCategorySection({ category }: { category: MenuCategory }) {
  return (
    <section className={styles.category} aria-labelledby={`cat-${category.id}`}>
      <div className={styles.categoryHead}>
        <h2 id={`cat-${category.id}`}>{category.name}</h2>
        {category.description && <p className={styles.categoryDesc}>{category.description}</p>}
      </div>
      <div className={styles.grid}>
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
