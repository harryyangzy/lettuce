import type { ActivityEvent } from "./types";

export interface DayCell {
  date: string; // YYYY-MM-DD
  layers: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function level(layers: number): DayCell["level"] {
  if (layers <= 0) return 0;
  if (layers < 15) return 1;
  if (layers < 40) return 2;
  if (layers < 90) return 3;
  return 4;
}

/** Aggregate activity into a date -> layers map. */
export function dailyTotals(activity: ActivityEvent[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const a of activity) {
    map.set(a.date, (map.get(a.date) ?? 0) + a.layers);
  }
  return map;
}

/**
 * Build a GitHub-style grid for the trailing `weeks` weeks, laid out as
 * 7 rows (Sun..Sat) x N columns. Returns column-major weeks.
 */
export function buildHeatmap(
  activity: ActivityEvent[],
  weeks = 27,
  today = new Date(),
): { weeks: DayCell[][]; monthLabels: { col: number; label: string }[] } {
  const totals = dailyTotals(activity);
  const end = new Date(today);
  // Snap end to the coming Saturday so the last column is complete.
  end.setDate(end.getDate() + (6 - end.getDay()));

  const grid: DayCell[][] = [];
  const monthLabels: { col: number; label: string }[] = [];
  let lastMonth = -1;

  for (let w = weeks - 1; w >= 0; w--) {
    const col: DayCell[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(end);
      date.setDate(end.getDate() - w * 7 - (6 - d));
      const key = isoDate(date);
      const layers = totals.get(key) ?? 0;
      col.push({ date: key, layers, level: level(layers) });
    }
    const colIndex = weeks - 1 - w;
    const firstOfCol = new Date(col[0].date);
    if (firstOfCol.getMonth() !== lastMonth) {
      lastMonth = firstOfCol.getMonth();
      monthLabels.push({
        col: colIndex,
        label: firstOfCol.toLocaleString("en-US", { month: "short" }),
      });
    }
    grid.push(col);
  }
  return { weeks: grid, monthLabels };
}

export function currentStreak(
  activity: ActivityEvent[],
  today = new Date(),
): number {
  const totals = dailyTotals(activity);
  let streak = 0;
  const cursor = new Date(today);
  // Allow today to be empty (streak still alive from yesterday).
  if ((totals.get(isoDate(cursor)) ?? 0) === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while ((totals.get(isoDate(cursor)) ?? 0) > 0) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function longestStreak(activity: ActivityEvent[]): number {
  const days = Array.from(dailyTotals(activity).entries())
    .filter(([, v]) => v > 0)
    .map(([k]) => k)
    .sort();
  let best = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const day of days) {
    const d = new Date(day);
    if (prev && (d.getTime() - prev.getTime()) / 86400000 === 1) {
      run++;
    } else {
      run = 1;
    }
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

export function layersThisMonth(
  activity: ActivityEvent[],
  today = new Date(),
): number {
  const m = today.getMonth();
  const y = today.getFullYear();
  return activity
    .filter((a) => {
      const d = new Date(a.date);
      return d.getMonth() === m && d.getFullYear() === y;
    })
    .reduce((sum, a) => sum + a.layers, 0);
}

export function totalLayers(activity: ActivityEvent[]): number {
  return activity.reduce((sum, a) => sum + a.layers, 0);
}
