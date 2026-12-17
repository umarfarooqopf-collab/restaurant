import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { content } from "@/data/content";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { HoursList } from "@/components/ui/HoursList";
import { ContactDetails } from "@/components/ui/ContactDetails";
import styles from "../contact/contact.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Book a table",
  description: `Reserve a table at ${siteConfig.name}. ${content.reservations.intro}`,
  path: "/reservations",
});

export default function ReservationsPage() {
  return (
    <>
      <PageHeader title={content.reservations.title} intro={content.reservations.intro} />
      <section className="section">
        <div className={`container ${styles.grid}`}>
          <ReservationForm timeSlots={siteConfig.reservations.timeSlots} maxGuests={siteConfig.reservations.maxGuests} />
          <aside className={styles.aside}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Opening hours</h2>
              <HoursList />
            </div>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Prefer to call?</h2>
              <ContactDetails />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
