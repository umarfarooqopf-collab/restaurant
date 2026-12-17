import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { content } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactDetails } from "@/components/ui/ContactDetails";
import { HoursList } from "@/components/ui/HoursList";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { MapEmbed } from "@/components/sections/MapEmbed";
import styles from "./contact.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `${content.contact.intro} Address, phone, email and opening hours for ${siteConfig.name}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader title={content.contact.title} intro={content.contact.intro} />
      <section className="section">
        <div className={`container ${styles.grid}`}>
          <ContactForm />
          <aside className={styles.aside}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Get in touch</h2>
              <ContactDetails />
              <SocialLinks className={styles.social} />
            </div>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Opening hours</h2>
              <HoursList />
            </div>
          </aside>
        </div>
        <div className={`container ${styles.mapWrap}`}>
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
