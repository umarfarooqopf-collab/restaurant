import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { NavMenu } from "@/components/layout/NavMenu";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo />
        <NavMenu
          items={siteConfig.nav}
          cta={siteConfig.navCta}
          phone={{ label: siteConfig.contact.phone, href: `tel:${siteConfig.contact.phoneHref}` }}
        />
        <Link href={siteConfig.navCta.href} className={`btn ${styles.cta}`}>
          {siteConfig.navCta.label}
        </Link>
      </div>
    </header>
  );
}
