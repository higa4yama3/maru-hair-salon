import { getDemoBlockedSlots } from "./demoBookings";

afterEach(() => {
  jest.useRealTimers();
});

test.each([
  { today: "2026-12-23T11:50:00", lastDay: "2027-05-31" },
  { today: "2026-08-31T11:50:00", lastDay: "2027-01-31" },
])("blocks lunch every day from $today to $lastDay", ({ today, lastDay }) => {
  jest.useFakeTimers().setSystemTime(new Date(today));

  const lunchDates = getDemoBlockedSlots()
    .filter((b) => b.startTime === "13:00" && b.endTime === "14:00")
    .map((b) => b.date);

  expect(lunchDates[0]).toBe(today.slice(0, 10));
  expect(lunchDates[lunchDates.length - 1]).toBe(lastDay);
  const dayCount =
    Math.round((Date.parse(lastDay) - Date.parse(today.slice(0, 10))) / 86400000) + 1;
  expect(new Set(lunchDates).size).toBe(dayCount);
});
