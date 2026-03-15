import { isToday, isTomorrow, format, parseISO } from "date-fns";

export function getRelativeDate(dateInput) {
  if (!dateInput) return "Date";

  const date = parseISO(dateInput);

  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";

  return format(date, "MMM do");
}
