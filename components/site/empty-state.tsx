type EmptyStateProps = {
  text: string;
};

export function EmptyState({ text }: EmptyStateProps) {
  return (
    <p className="rounded-2xl border border-dashed border-slate-300 bg-white/70 px-4 py-6 text-sm leading-7 text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
      {text}
    </p>
  );
}
