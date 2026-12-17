import { siteConfig } from "@/config/site";
import { mapEmbedUrl } from "@/lib/format";
import styles from "./Visit.module.css";

export function MapEmbed() {
  return (
    <div className={styles.map}>
      <iframe
        src={mapEmbedUrl()}
        title={`Map showing ${siteConfig.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
