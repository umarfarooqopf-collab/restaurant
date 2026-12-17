import type { ComponentType, SVGProps } from "react";
import { siteConfig } from "@/config/site";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  TripadvisorIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/ui/Icons";
import styles from "./SocialLinks.module.css";

const icons: Record<keyof typeof siteConfig.social, { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }> = {
  instagram: { label: "Instagram", Icon: InstagramIcon },
  facebook: { label: "Facebook", Icon: FacebookIcon },
  tiktok: { label: "TikTok", Icon: TikTokIcon },
  x: { label: "X", Icon: XIcon },
  youtube: { label: "YouTube", Icon: YouTubeIcon },
  tripadvisor: { label: "Tripadvisor", Icon: TripadvisorIcon },
};

export function SocialLinks({ className }: { className?: string }) {
  const entries = (Object.keys(icons) as (keyof typeof icons)[]).filter((k) => siteConfig.social[k]);
  if (!entries.length) return null;
  return (
    <ul className={`${styles.list} ${className ?? ""}`}>
      {entries.map((key) => {
        const { label, Icon } = icons[key];
        return (
          <li key={key}>
            <a href={siteConfig.social[key]} target="_blank" rel="noopener noreferrer" className={styles.link}>
              <Icon />
              <span className="visually-hidden">
                {siteConfig.name} on {label}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
