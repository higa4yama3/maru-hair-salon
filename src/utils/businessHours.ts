import type { BusinessHours } from "../types";
import { DAY_NAMES } from "./formatDate";

const DAYS_FROM_MONDAY = [1, 2, 3, 4, 5, 6, 0] as const;

/** Positions in the Monday-first week: [0, 2, 3, 4] → "月・水〜金" */
function formatDays(positions: readonly number[]): string {
  const runs: number[][] = [];
  for (const p of positions) {
    const run = runs[runs.length - 1];
    if (run && run[run.length - 1] === p - 1) run.push(p);
    else runs.push([p]);
  }
  const name = (p: number) => DAY_NAMES[DAYS_FROM_MONDAY[p]];
  return runs
    .map((run) =>
      run.length >= 3
        ? `${name(run[0])}〜${name(run[run.length - 1])}`
        : run.map(name).join("・")
    )
    .join("・");
}

const trimHour = (time: string) => time.replace(/^0(?=\d:)/, "");

const findOpenHours = (businessHours: readonly BusinessHours[], dayOfWeek: number) =>
  businessHours.find((h) => h.dayOfWeek === dayOfWeek && !h.isHoliday);

/** "火曜定休", or null when no weekday is a regular closing day. */
export function formatClosedDays(
  businessHours: readonly BusinessHours[]
): string | null {
  const closed = DAYS_FROM_MONDAY.flatMap((dayOfWeek, position) =>
    findOpenHours(businessHours, dayOfWeek) ? [] : [position]
  );
  return closed.length > 0 ? `${formatDays(closed)}曜定休` : null;
}

/** One line per distinct opening time, then the regular closing days. */
export function formatBusinessHours(
  businessHours: readonly BusinessHours[]
): readonly string[] {
  const open: { readonly label: string; readonly positions: number[] }[] = [];

  DAYS_FROM_MONDAY.forEach((dayOfWeek, position) => {
    const hours = findOpenHours(businessHours, dayOfWeek);
    if (!hours) return;
    const label = `${trimHour(hours.startTime)}–${trimHour(hours.endTime)}`;
    const group = open.find((g) => g.label === label);
    if (group) group.positions.push(position);
    else open.push({ label, positions: [position] });
  });

  const lines = open.map((g) => `${formatDays(g.positions)}　${g.label}`);
  const closedDays = formatClosedDays(businessHours);
  return closedDays ? [...lines, closedDays] : lines;
}
