import { formatBusinessHours, formatClosedDays } from "./businessHours";
import { DEFAULT_BUSINESS_HOURS } from "../constants/schedule";

describe("formatBusinessHours", () => {
  it("describes the hours that bookings are taken for", () => {
    expect(formatBusinessHours(DEFAULT_BUSINESS_HOURS)).toEqual([
      "月・水〜金　10:00–20:00",
      "土　9:00–18:00",
      "日　10:00–16:00",
      "火曜定休",
    ]);
  });

  it("joins two consecutive days and omits closing days when there are none", () => {
    const hours = [0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) => ({
      dayOfWeek,
      startTime: "10:00",
      endTime: dayOfWeek === 0 || dayOfWeek === 6 ? "17:00" : "19:00",
      isHoliday: false,
    }));
    expect(formatBusinessHours(hours)).toEqual([
      "月〜金　10:00–19:00",
      "土・日　10:00–17:00",
    ]);
  });
});

describe("formatClosedDays", () => {
  const closedOn = (...days: number[]) =>
    DEFAULT_BUSINESS_HOURS.map((h) => ({ ...h, isHoliday: days.includes(h.dayOfWeek) }));

  it("names the regular closing days of the schedule", () => {
    expect(formatClosedDays(DEFAULT_BUSINESS_HOURS)).toBe("火曜定休");
    expect(formatClosedDays(closedOn(1, 2))).toBe("月・火曜定休");
  });

  it("returns null when there are none", () => {
    expect(formatClosedDays(closedOn())).toBeNull();
  });
});
