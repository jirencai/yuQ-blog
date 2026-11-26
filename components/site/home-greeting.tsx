"use client";

import { useSyncExternalStore } from "react";

const WEEKDAYS = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];

function greetingFor(hour: number): string {
  if (hour < 5) return "夜深了";
  if (hour < 11) return "早上好";
  if (hour < 13) return "中午好";
  if (hour < 18) return "下午好";
  return "晚上好";
}

// One string so the snapshot stays referentially stable between reads.
function readNow(): string {
  const now = new Date();
  const date = `${now.getMonth() + 1}月${now.getDate()}日 · ${WEEKDAYS[now.getDay()]}`;
  return `${greetingFor(now.getHours())}|${date}`;
}

const subscribe = () => () => {};

// The home page is prerendered, so the greeting and date are read in the
// reader's browser; the server renders a neutral "你好" with no date.
function useNow(): { greeting: string; date: string } {
  const snapshot = useSyncExternalStore(subscribe, readNow, () => "你好|");
  const [greeting, date] = snapshot.split("|");
  return { greeting, date };
}

export function HomeGreetingDate() {
  const { date } = useNow();
  return <span className="inline-block min-h-[1.25rem]">{date}</span>;
}

export function HomeGreetingWord() {
  const { greeting } = useNow();
  return <>{greeting}</>;
}
