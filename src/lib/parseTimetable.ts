import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

export const workbookLayouts = {
  physicalCampus: "class header -> time-slot columns -> weekday rows",
  pureOnline: "class header -> UNIT row -> day/time rows"
} as const;

export function sourceSummary(meta: TimetableMeta) {
  return meta.sources.map((source) => ({
    campus: source.campus,
    file: source.file,
    layout: source.layout,
    rows: source.rows,
    columns: source.columns,
    blocks: source.blocks,
    entries: source.entries
  }));
}

export function timetableFacets(entries: TimetableEntry[]) {
  return {
    campuses: unique(entries.map((entry) => entry.campus)),
    courses: unique(entries.map((entry) => entry.course)),
    classGroups: unique(entries.map((entry) => entry.classGroup)),
    lecturers: unique(entries.map((entry) => entry.lecturer)),
    rooms: unique(entries.map((entry) => entry.room)),
    days: unique(entries.map((entry) => entry.day)),
    timeSlots: unique(entries.map((entry) => `${entry.startTime}-${entry.endTime}`))
  };
}

function unique(values: Array<string | undefined>) {
  return [...new Set(values.filter(Boolean) as string[])].sort((a, b) => a.localeCompare(b));
}
