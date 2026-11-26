type PageIntroProps = {
  title: string;
  description: string;
  countText?: string;
};

export function PageIntro({ title, description, countText }: PageIntroProps) {
  return (
    <header className="space-y-4 pb-2">
      <h1 className="section-title">{title}</h1>
      <div aria-hidden="true" className="ink-divider" />
      <p className="section-subtitle">{description}</p>
      {countText ? <p className="chip">{countText}</p> : null}
    </header>
  );
}
