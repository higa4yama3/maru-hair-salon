import { memo } from "react";
import type { Booking, BlockedSlot, BusinessHours } from "../types";
import {
  getAvailableSlots,
  timeToMinutes,
  minutesToTime,
} from "../utils/availability";
import { SPECIAL_DATES } from "../constants/schedule";
import { formatDateLabel } from "../utils/formatDate";

interface SlotSectionProps {
  readonly selectedDate: string | null;
  readonly selectedTime: string | null;
  readonly onSelectTime: (time: string) => void;
  readonly bookings: readonly Booking[];
  readonly blockedSlots: readonly BlockedSlot[];
  readonly totalDuration: number;
  readonly businessHours: readonly BusinessHours[];
}

export const SlotSection = memo(function SlotSection({
  selectedDate,
  selectedTime,
  onSelectTime,
  bookings,
  blockedSlots,
  totalDuration,
  businessHours,
}: SlotSectionProps) {
  const slots = selectedDate
    ? getAvailableSlots(
        selectedDate,
        totalDuration,
        bookings,
        blockedSlots,
        businessHours,
        SPECIAL_DATES,
        new Date()
      )
    : [];

  return (
    <section aria-labelledby="slots-heading">
      <div className="side-head">
        <h2 id="slots-heading">
          {selectedDate ? `${formatDateLabel(selectedDate)}の空き` : "時間"}
        </h2>
        {selectedDate && <p>所要{totalDuration}分</p>}
      </div>
      {slots.length > 0 ? (
        <div className="slots" role="group" aria-label="時間帯">
          {slots.map((start) => (
            <button
              key={start}
              type="button"
              className="time-slot"
              onClick={() => onSelectTime(start)}
              aria-pressed={selectedTime === start}
              aria-label={`${start}〜${minutesToTime(timeToMinutes(start) + totalDuration)}`}
            >
              {start}
            </button>
          ))}
        </div>
      ) : (
        <p className="slots-empty">
          {selectedDate
            ? "この日は予約が埋まっています"
            : totalDuration === 0
            ? "メニューと日付を選ぶと、ここに空き時間が出ます"
            : "日付を選ぶと、ここに空き時間が出ます"}
        </p>
      )}
    </section>
  );
});
