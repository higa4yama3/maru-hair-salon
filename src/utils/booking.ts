import type { Booking, BookingData } from "../types";
import { timeToMinutes, minutesToTime } from "./availability";

/** Turns a completed selection into a booking that occupies its slot. */
export function createBooking(data: BookingData): Booking | null {
  const { menuItems, date, time, customer } = data;
  if (!date || !time || menuItems.length === 0) return null;

  const totalDuration = menuItems.reduce((s, m) => s + m.duration, 0);
  return {
    id: `web-${date}-${time}`,
    date,
    startTime: time,
    endTime: minutesToTime(timeToMinutes(time) + totalDuration),
    menuItemIds: menuItems.map((m) => m.id),
    totalDuration,
    totalPrice: menuItems.reduce((s, m) => s + m.price, 0),
    customerName: customer.name,
    customerPhone: customer.phone,
    customerNote: customer.note,
    status: "confirmed",
  };
}
