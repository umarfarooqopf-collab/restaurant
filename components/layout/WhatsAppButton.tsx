import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/format";
import { WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./WhatsAppButton.module.css";

/** Floating WhatsApp chat button. Hidden when contact.whatsapp is empty in config/site.ts */
export function WhatsAppButton() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.button}>
      <WhatsAppIcon />
      <span className="visually-hidden">Chat with {siteConfig.name} on WhatsApp</span>
    </a>
  );
}
