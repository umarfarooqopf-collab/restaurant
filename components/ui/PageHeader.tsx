type Props = { title: string; intro?: string; eyebrow?: string };

export function PageHeader({ title, intro, eyebrow }: Props) {
  return (
    <header className="page-header">
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
      </div>
    </header>
  );
}
