import SearchPageClient from "@/components/pages/SearchPageClient";
import timetableData from "@/data/timetable.json";
import timetableMeta from "@/data/timetable-meta.json";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

export default async function SearchPage({
  searchParams
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  return (
    <SearchPageClient
      entries={timetableData as TimetableEntry[]}
      meta={timetableMeta as TimetableMeta}
      initialQuery={String(params.q ?? "")}
      initialCampus={String(params.campus ?? "All")}
      initialDay={String(params.day ?? "All")}
    />
  );
}
