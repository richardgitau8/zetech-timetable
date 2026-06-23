import ElectricalEngineeringClient from "@/components/pages/ElectricalEngineeringClient";
import timetableData from "@/data/timetable.json";
import type { TimetableEntry } from "@/types/timetable";

export default async function ElectricalEngineeringPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  return <ElectricalEngineeringClient entries={timetableData as TimetableEntry[]} initialGroup={String(params.group ?? "All")} />;
}
