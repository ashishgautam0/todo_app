// Lightweight date helpers (no external date library needed).

export const startOfDay = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

export const addDays = (date, days) => {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
};

export const addMonths = (date, months) => {
  const d = new Date(date);
  const targetDay = d.getDate();
  d.setMonth(d.getMonth() + months);
  // Handle month overflow (e.g. Jan 31 + 1 month should land on end of Feb).
  if (d.getDate() < targetDay) {
    d.setDate(0);
  }
  return d;
};

export const addYears = (date, years) => {
  const d = new Date(date);
  d.setFullYear(d.getFullYear() + years);
  return d;
};

export const isSameDay = (a, b) => {
  if (!a || !b) return false;
  const da = new Date(a);
  const db = new Date(b);
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  );
};

export const isToday = (date) => isSameDay(date, new Date());

export const isTomorrow = (date) => isSameDay(date, addDays(new Date(), 1));

// Overdue = strictly before today.
export const isOverdue = (date) => {
  if (!date) return false;
  return startOfDay(date).getTime() < startOfDay(new Date()).getTime();
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const WEEKDAYS_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Human-friendly label for a due date, Todoist style.
export const formatDueDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  if (isToday(d)) return "Today";
  if (isTomorrow(d)) return "Tomorrow";
  if (isSameDay(d, addDays(new Date(), -1))) return "Yesterday";

  const now = new Date();
  const withinWeek =
    d.getTime() > now.getTime() &&
    d.getTime() < addDays(now, 7).getTime();
  if (withinWeek) return WEEKDAYS_FULL[d.getDay()];

  const sameYear = d.getFullYear() === now.getFullYear();
  return `${d.getDate()} ${MONTHS[d.getMonth()]}${
    sameYear ? "" : " " + d.getFullYear()
  }`;
};

export const shortWeekday = (i) => WEEKDAYS[i];
export const monthName = (i) => MONTHS[i];
