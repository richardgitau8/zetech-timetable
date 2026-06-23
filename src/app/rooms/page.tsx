import RoomFinderClient from "@/components/pages/RoomFinderClient";
import timetableData from "@/data/timetable.json";
import timetableMeta from "@/data/timetable-meta.json";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

export default function RoomFinderPage() {
  return <RoomFinderClient entries={timetableData as TimetableEntry[]} meta={timetableMeta as TimetableMeta} />;
}
