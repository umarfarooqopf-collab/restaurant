import Image from "next/image";
import Link from "next/link";
import { offers } from "@/data/offers";
import { content } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./Offers.module.css";

export function Offers() {
  if (!offers.length) return null;
  const c = content.home.offers;
  return (
    <section className="section">
      <div className="container">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} />
        <div className={styles.grid}>
          {offers.map((offer) => (
            <article key={offer.title} className={styles.card}>
              <Image src={offer.image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" className={styles.img} />
              <div className={styles.body}>
                {offer.badge && <span className={styles.badge}>{offer.badge}</span>}
                <h3 className={styles.title}>{offer.title}</h3>
                <p>{offer.description}</p>
                {offer.cta && (
                  <Link href={offer.cta.href} className="btn btn--light">
                    {offer.cta.label}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
