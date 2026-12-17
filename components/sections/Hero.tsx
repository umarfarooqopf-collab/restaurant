import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { content } from "@/data/content";
import styles from "./Hero.module.css";

export function Hero() {
  const hero = content.home.hero;
  return (
    <section className={styles.hero}>
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className={styles.bg}
      />
      <div className={styles.overlay} />
      <div className={`container ${styles.inner}`}>
        <p className={styles.name}>{siteConfig.name}</p>
        <span className={`eyebrow ${styles.eyebrow}`}>{hero.eyebrow}</span>
        <h1 className={styles.title}>{hero.title}</h1>
        <p className={styles.text}>{hero.text}</p>
        <div className={styles.actions}>
          <Link href={hero.primaryCta.href} className="btn">
            {hero.primaryCta.label}
          </Link>
          <Link href={hero.secondaryCta.href} className="btn btn--light">
            {hero.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
