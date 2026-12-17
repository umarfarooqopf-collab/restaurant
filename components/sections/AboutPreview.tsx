import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import styles from "./AboutPreview.module.css";

export function AboutPreview() {
  const c = content.home.about;
  return (
    <section className="section section-alt">
      <div className={`container ${styles.grid}`}>
        <div className={styles.media}>
          <Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 860px) 100vw, 50vw" className={styles.img} />
        </div>
        <div>
          <span className="eyebrow">{c.eyebrow}</span>
          <h2>{c.title}</h2>
          <p className="lead">{c.text}</p>
          <Link href={c.cta.href} className="btn btn--outline">
            {c.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
