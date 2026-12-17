import { content } from "@/data/content";
import { mapLink } from "@/lib/format";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactDetails } from "@/components/ui/ContactDetails";
import { HoursList } from "@/components/ui/HoursList";
import { MapEmbed } from "@/components/sections/MapEmbed";
import styles from "./Visit.module.css";

export function Visit() {
  const c = content.home.visit;
  return (
    <section className="section section-alt">
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionHeading eyebrow={c.eyebrow} title={c.title} />
          <div className={styles.cards}>
            <div className={styles.card}>
              <h3>Contact</h3>
              <ContactDetails />
              <a href={mapLink()} target="_blank" rel="noopener noreferrer" className={`text-link ${styles.directions}`}>
                Get directions
              </a>
            </div>
            <div className={styles.card}>
              <h3>Opening hours</h3>
              <HoursList />
            </div>
          </div>
        </div>
        <MapEmbed />
      </div>
    </section>
  );
}
