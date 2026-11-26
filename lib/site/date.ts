function parseDate(date: string): Date | null {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

// "2026年3月17日"
export function formatLongDate(date: string): string {
  const parsed = parseDate(date);

  if (!parsed) {
    return date;
  }

  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(parsed);
}

// "2026-3-17": month and day without padding.
export function formatShortDate(date: string): string {
  const parsed = parseDate(date);

  if (!parsed) {
    return date;
  }

  return `${parsed.getUTCFullYear()}-${parsed.getUTCMonth() + 1}-${parsed.getUTCDate()}`;
}

// "03 · 17", for lists already grouped by year.
export function formatMonthDay(date: string): string {
  const parsed = parseDate(date);

  if (!parsed) {
    return date;
  }

  const month = String(parsed.getUTCMonth() + 1).padStart(2, "0");
  const day = String(parsed.getUTCDate()).padStart(2, "0");
  return `${month} · ${day}`;
}
