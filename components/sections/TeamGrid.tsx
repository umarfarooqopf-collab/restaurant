import Image from "next/image";
import { team } from "@/data/team";
import styles from "./TeamGrid.module.css";

export function TeamGrid({ title }: { title: string }) {
  if (!team.length) return null;
  return (
    <section className="section section-alt">
      <div className="container">
        <h2>{title}</h2>
        <ul className={styles.grid}>
          {team.map((m) => (
            <li key={m.name} className={styles.member}>
              <div className={styles.photo}>
                <Image src={m.image} alt={m.name} fill sizes="(max-width: 640px) 100vw, 33vw" className={styles.img} />
              </div>
              <h3 className={styles.name}>{m.name}</h3>
              <p className={styles.role}>{m.role}</p>
              {m.bio && <p className={styles.bio}>{m.bio}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
