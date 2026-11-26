type EmptyStateProps = {
  text: string;
};

export function EmptyState({ text }: EmptyStateProps) {
  return <p className="py-10 text-center text-[15px] leading-7 text-[color:var(--muted)]">{text}</p>;
}
