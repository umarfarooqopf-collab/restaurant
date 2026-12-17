import { siteConfig } from "@/config/site";
import { formatHours } from "@/lib/format";
import styles from "./HoursList.module.css";

export function HoursList({ className }: { className?: string }) {
  return (
    <dl className={`${styles.list} ${className ?? ""}`}>
      {siteConfig.hours.map((h) => (
        <div key={h.label} className={styles.row}>
          <dt>{h.label}</dt>
          <dd>{formatHours(h.opens, h.closes)}</dd>
        </div>
      ))}
    </dl>
  );
}
