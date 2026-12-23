import { memo, useState, useMemo, useCallback } from "react";
import type { Booking, BlockedSlot, BusinessHours } from "../types";
import { getBusinessHoursForDate, hasAnySlot } from "../utils/availability";
import {
  MAX_ADVANCE_MONTHS,
  MIN_ADVANCE_HOURS,
  SPECIAL_DATES,
} from "../constants/schedule";
import { formatClosedDays } from "../utils/businessHours";
import { DAY_NAMES, formatDateLabel } from "../utils/formatDate";

interface CalendarSectionProps {
  readonly selectedDate: string | null;
  readonly onSelectDate: (date: string) => void;
  readonly bookings: readonly Booking[];
  readonly blockedSlots: readonly BlockedSlot[];
  readonly totalDuration: number;
  readonly businessHours: readonly BusinessHours[];
}

export const CalendarSection = memo(function CalendarSection({
  selectedDate,
  onSelectDate,
  bookings,
  blockedSlots,
  totalDuration,
  businessHours,
}: CalendarSectionProps) {
  const [viewDate, setViewDate] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  // Read the clock on every render so a page left open drops expired days
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const canPrevMonth = viewDate > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNextMonth =
    viewDate < new Date(today.getFullYear(), today.getMonth() + MAX_ADVANCE_MONTHS, 1);

  const days = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const result: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) result.push(null);
    for (let d = 1; d <= daysInMonth; d++) result.push(d);
    return result;
  }, [year, month]);

  const moveMonth = useCallback((offset: number) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));
  }, []);

  const isMenuUnselected = totalDuration === 0;
  const bookingRules = [
    formatClosedDays(businessHours),
    `受付は${MIN_ADVANCE_HOURS}時間前まで`,
  ]
    .filter(Boolean)
    .join("、");

  return (
    <section id="calendar" className="calendar" aria-labelledby="calendar-heading">
      <div className="calendar-head">
        <h2 id="calendar-heading" className="display" aria-live="polite">
          <span className="sr-only">{year}年</span>
          {month + 1}月
        </h2>
        <div className="month-nav">
          <button
            type="button"
            onClick={() => moveMonth(-1)}
            disabled={!canPrevMonth}
            aria-label="前の月"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => moveMonth(1)}
            disabled={!canNextMonth}
            aria-label="次の月"
          >
            →
          </button>
        </div>
      </div>
      <p className="calendar-note">
        {isMenuUnselected
          ? "先にメニューを選ぶと、空きのある日がわかります"
          : `白い丸が空きのある日です。${bookingRules}`}
      </p>

      <div
        className="cal-grid"
        role="group"
        aria-label={`${year}年${month + 1}月の日付`}
      >
        {DAY_NAMES.map((d) => (
          <div key={d} className="cal-dow" aria-hidden="true">
            {d}
          </div>
        ))}
        {days.map((d, i) => {
          if (d === null) return <div key={`e${i}`} />;

          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const date = new Date(year, month, d);
          const isClosed =
            getBusinessHoursForDate(dateStr, businessHours, SPECIAL_DATES) === null;
          const isPast = date < today;
          const isToday = date.getTime() === today.getTime();
          const isOpen = hasAnySlot(
            dateStr,
            totalDuration,
            bookings,
            blockedSlots,
            businessHours,
            SPECIAL_DATES,
            now
          );
          const isSelected = selectedDate === dateStr;

          const status = isClosed
            ? "定休日"
            : isPast
            ? "過去の日付"
            : isMenuUnselected
            ? ""
            : isOpen
            ? "空きあり"
            : "空きなし";

          return (
            <button
              key={dateStr}
              type="button"
              className={`cal-day${isSelected ? " selected" : ""}${isToday ? " today" : ""}`}
              onClick={() => onSelectDate(dateStr)}
              disabled={!isOpen}
              aria-pressed={isSelected}
              aria-current={isToday ? "date" : undefined}
              aria-label={`${formatDateLabel(dateStr)}${status ? ` ${status}` : ""}`}
            >
              {isSelected && (
                <svg className="cal-hair" viewBox="0 0 100 100" aria-hidden="true">
                  <path
                    d="M10 58C4 14 34 4 52 6C78 4 98 20 90 58C86 42 78 34 66 36C48 42 30 40 24 34C16 40 12 48 10 58Z"
                    fill="#111"
                  />
                </svg>
              )}
              <span>{d}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
});
