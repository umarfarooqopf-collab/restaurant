import { menu } from "@/data/menu";
import { content } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuItemCard } from "@/components/ui/MenuItemCard";
import styles from "./PopularDishes.module.css";

export function PopularDishes() {
  const c = content.home.popular;
  const items = menu
    .flatMap((cat) => cat.items)
    .filter((item) => item.tags?.includes("popular"))
    .slice(0, c.limit);
  if (!items.length) return null;

  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} cta={c.cta} />
        <div className={styles.grid}>
          {items.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
