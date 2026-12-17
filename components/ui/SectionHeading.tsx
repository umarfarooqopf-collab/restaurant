import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  cta?: { label: string; href: string };
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, text, cta, as: Tag = "h2" }: Props) {
  return (
    <div className={`section-head ${cta ? "section-head--row" : ""}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <Tag>{title}</Tag>
        {text && <p className="lead">{text}</p>}
      </div>
      {cta && (
        <Link href={cta.href} className="text-link">
          {cta.label}
        </Link>
      )}
    </div>
  );
}
