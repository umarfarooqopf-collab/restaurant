import Link from "next/link";
import { content } from "@/data/content";
import { whatsappLink } from "@/lib/format";
import styles from "./ReserveBanner.module.css";

export function ReserveBanner() {
  const c = content.home.reserveBanner;
  const wa = whatsappLink();
  return (
    <section className={styles.banner}>
      <div className={`container ${styles.inner}`}>
        <div>
          <h2 className={styles.title}>{c.title}</h2>
          <p className={styles.text}>{c.text}</p>
        </div>
        <div className={styles.actions}>
          <Link href={c.cta.href} className="btn">
            {c.cta.label}
          </Link>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--light">
              WhatsApp us
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
