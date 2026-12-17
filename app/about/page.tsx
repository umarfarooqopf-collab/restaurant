import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { content } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { TeamGrid } from "@/components/sections/TeamGrid";
import styles from "./about.module.css";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `${content.about.intro} The story of ${siteConfig.name}.`,
  path: "/about",
});

export default function AboutPage() {
  const c = content.about;
  return (
    <>
      <PageHeader title={c.title} intro={c.intro} />
      <section className="section">
        <div className={`container ${styles.grid}`}>
          <div className={styles.media}>
            <Image src={c.image} alt={c.imageAlt} fill preload sizes="(max-width: 860px) 100vw, 50vw" className={styles.img} />
          </div>
          <div className={styles.text}>
            {c.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>
      <TeamGrid title={c.teamTitle} />
    </>
  );
}
