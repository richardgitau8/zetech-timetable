import type { TimetableEntry } from "@/types/timetable";

export const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function getCurrentDayName(date = new Date()) {
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

export function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function formatTimeRange(entry: Pick<TimetableEntry, "startTime" | "endTime">) {
  return `${entry.startTime} - ${entry.endTime}`;
}

export function entriesForToday(entries: TimetableEntry[], date = new Date()) {
  const today = getCurrentDayName(date);
  return entries.filter((entry) => entry.day === today).sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
}

export function getNextLesson(entries: TimetableEntry[], date = new Date()) {
  if (!entries.length) return undefined;
  const today = getCurrentDayName(date);
  const todayIndex = DAY_ORDER.indexOf(today);
  const nowMinutes = date.getHours() * 60 + date.getMinutes();

  return [...entries]
    .map((entry) => {
      const entryDayIndex = DAY_ORDER.indexOf(entry.day);
      const normalizedDay = entryDayIndex >= 0 ? entryDayIndex : 99;
      let dayOffset = normalizedDay - todayIndex;
      if (dayOffset < 0) dayOffset += 7;
      const startMinutes = timeToMinutes(entry.startTime);
      if (dayOffset === 0 && startMinutes < nowMinutes) dayOffset = 7;
      return { entry, rank: dayOffset * 1440 + startMinutes };
    })
    .sort((a, b) => a.rank - b.rank)[0]?.entry;
}

export function daySort(a: string, b: string) {
  return DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b);
}
