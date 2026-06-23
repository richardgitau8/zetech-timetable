import CampusTimetablesClient from "@/components/pages/CampusTimetablesClient";
import timetableData from "@/data/timetable.json";
import timetableMeta from "@/data/timetable-meta.json";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

export default function CampusTimetablesPage() {
  return <CampusTimetablesClient entries={timetableData as TimetableEntry[]} meta={timetableMeta as TimetableMeta} />;
}
