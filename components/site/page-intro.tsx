type PageIntroProps = {
  kicker: string;
  title: string;
  description: string;
  countText?: string;
};

export function PageIntro({ kicker, title, description, countText }: PageIntroProps) {
  return (
    <header className="page-panel space-y-4">
      <p className="kicker">{kicker}</p>
      <h1 className="section-title">{title}</h1>
      <p className="section-subtitle">{description}</p>
      <div className="ink-divider" />
      {countText ? <p className="text-sm text-slate-500 dark:text-slate-400">{countText}</p> : null}
    </header>
  );
}
