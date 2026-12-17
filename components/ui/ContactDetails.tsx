import { siteConfig } from "@/config/site";
import { fullAddress, mapLink } from "@/lib/format";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/ui/Icons";
import styles from "./ContactDetails.module.css";

export function ContactDetails({ className }: { className?: string }) {
  const { phone, phoneHref, email } = siteConfig.contact;
  return (
    <ul className={`${styles.list} ${className ?? ""}`}>
      <li>
        <PinIcon className={styles.icon} />
        <a href={mapLink()} target="_blank" rel="noopener noreferrer">
          {fullAddress()}
        </a>
      </li>
      <li>
        <PhoneIcon className={styles.icon} />
        <a href={`tel:${phoneHref}`}>{phone}</a>
      </li>
      <li>
        <MailIcon className={styles.icon} />
        <a href={`mailto:${email}`}>{email}</a>
      </li>
    </ul>
  );
}
