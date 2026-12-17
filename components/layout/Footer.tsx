import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HoursList } from "@/components/ui/HoursList";
import { ContactDetails } from "@/components/ui/ContactDetails";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo onDark />
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <SocialLinks />
        </div>

        <div>
          <h2 className={styles.heading}>Visit</h2>
          <ContactDetails />
        </div>

        <div>
          <h2 className={styles.heading}>Opening hours</h2>
          <HoursList />
        </div>

        <nav aria-label="Footer">
          <h2 className={styles.heading}>Explore</h2>
          <ul className={styles.links}>
            {[...siteConfig.nav, siteConfig.navCta].map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
