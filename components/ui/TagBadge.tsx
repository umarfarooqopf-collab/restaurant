import { tagLabels, type MenuTag } from "@/data/menu";
import styles from "./TagBadge.module.css";

export function TagBadge({ tag }: { tag: MenuTag }) {
  return <span className={`${styles.tag} ${styles[tag.replace("-", "")] ?? ""}`}>{tagLabels[tag]}</span>;
}
