import Link from "next/link";
import { content } from "@/data/content";

export default function NotFound() {
  const c = content.notFound;
  return (
    <section className="section">
      <div className="container">
        <h1>{c.title}</h1>
        <p className="lead">{c.text}</p>
        <Link href={c.cta.href} className="btn">
          {c.cta.label}
        </Link>
      </div>
    </section>
  );
}
