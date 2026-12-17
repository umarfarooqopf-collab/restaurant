import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { menu } from "@/data/menu";
import { content } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { MenuTabs } from "@/components/sections/MenuTabs";
import { MenuCategorySection } from "@/components/sections/MenuCategorySection";
import styles from "@/components/sections/Menu.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Menu",
  description: `${content.menu.intro} See the full menu at ${siteConfig.name}.`,
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <PageHeader title={content.menu.title} intro={content.menu.intro} />
      <MenuTabs
        tabs={menu.map((c) => ({ id: c.id, name: c.name }))}
        panels={menu.map((c) => (
          <MenuCategorySection key={c.id} category={c} />
        ))}
      />
      <div className="container">
        <p className={styles.note}>{content.menu.note}</p>
      </div>
    </>
  );
}
