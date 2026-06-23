import LecturerFinderClient from "@/components/pages/LecturerFinderClient";
import timetableData from "@/data/timetable.json";
import timetableMeta from "@/data/timetable-meta.json";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

export default function LecturerFinderPage() {
  return <LecturerFinderClient entries={timetableData as TimetableEntry[]} meta={timetableMeta as TimetableMeta} />;
}
