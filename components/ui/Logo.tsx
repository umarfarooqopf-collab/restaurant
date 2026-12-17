import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import styles from "./Logo.module.css";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  const { logo, name } = siteConfig;
  return (
    <Link href="/" className={`${styles.logo} ${onDark ? styles.onDark : ""}`}>
      <Image
        src={onDark ? logo.srcOnDark : logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className={styles.img}
        preload={!onDark}
      />
      <span className="visually-hidden">{name} home</span>
    </Link>
  );
}
