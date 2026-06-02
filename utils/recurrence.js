// Structured recurrence (no natural-language parsing).
//
// A recurrence rule has the shape:
//   { freq: "daily" | "weekly" | "monthly" | "yearly",
//     interval: number,          // every N units
//     weekdays: number[] }       // only for weekly: 0=Sun ... 6=Sat
import {
  addDays,
  addMonths,
  addYears,
  startOfDay,
  WEEKDAYS_FULL,
} from "./date";

export const FREQS = ["daily", "weekly", "monthly", "yearly"];

export const defaultRecurrence = (freq = "daily") => ({
  freq,
  interval: 1,
  weekdays: freq === "weekly" ? [new Date().getDay()] : [],
});

// Compute the next occurrence strictly after `from` (defaults to the rule's
// own due date or today). Returns a Date.
export const nextOccurrence = (rule, from) => {
  if (!rule) return null;
  const base = startOfDay(from || new Date());
  const interval = Math.max(1, rule.interval || 1);

  switch (rule.freq) {
    case "daily":
      return addDays(base, interval);

    case "weekly": {
      const days = (rule.weekdays && rule.weekdays.length
        ? rule.weekdays
        : [base.getDay()]
      )
        .slice()
        .sort((a, b) => a - b);

      // Look for the next selected weekday after `base` within this week.
      for (const wd of days) {
        if (wd > base.getDay()) {
          return addDays(base, wd - base.getDay());
        }
      }
      // Otherwise jump `interval` weeks ahead to the first selected weekday.
      const first = days[0];
      const daysUntilNextBlock =
        interval * 7 - base.getDay() + first;
      return addDays(base, daysUntilNextBlock);
    }

    case "monthly":
      return addMonths(base, interval);

    case "yearly":
      return addYears(base, interval);

    default:
      return addDays(base, interval);
  }
};

// Human-readable summary, e.g. "Every 2 weeks on Mon, Thu".
export const describeRecurrence = (rule) => {
  if (!rule) return "";
  const n = Math.max(1, rule.interval || 1);
  const every = n === 1 ? "Every" : `Every ${n}`;

  switch (rule.freq) {
    case "daily":
      return n === 1 ? "Every day" : `Every ${n} days`;
    case "weekly": {
      const unit = n === 1 ? "week" : `${n} weeks`;
      if (rule.weekdays && rule.weekdays.length) {
        const names = rule.weekdays
          .slice()
          .sort((a, b) => a - b)
          .map((d) => WEEKDAYS_FULL[d].slice(0, 3))
          .join(", ");
        return `${every} ${unit} on ${names}`;
      }
      return `${every} ${unit}`;
    }
    case "monthly":
      return n === 1 ? "Every month" : `Every ${n} months`;
    case "yearly":
      return n === 1 ? "Every year" : `Every ${n} years`;
    default:
      return "";
  }
};
