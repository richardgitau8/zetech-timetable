"use client";

import { useMemo, useState } from "react";
import PageShell from "@/components/PageShell";
import SearchBar from "@/components/SearchBar";
import SearchPanel from "@/components/SearchPanel";
import FilterChips from "@/components/FilterChips";
import TimetableGrid from "@/components/TimetableGrid";
import { searchTimetable } from "@/lib/searchTimetable";
import { titleCaseName } from "@/lib/display";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

export default function LecturerFinderClient({ entries, meta }: { entries: TimetableEntry[]; meta: TimetableMeta }) {
  const [query, setQuery] = useState("");
  const [campus, setCampus] = useState("All");
  const entriesWithLecturers = useMemo(() => entries.filter((entry) => entry.lecturer), [entries]);
  const popularLecturers = ["AMOS MAINGI", "PHILIP WEKESA", "ALLAN MUCHEMI", "SAMUEL MBUGUA", "GIBSON KIPKOECH"].filter((name) =>
    meta.lecturers.includes(name)
  );

  const results = useMemo(
    () =>
      searchTimetable(entriesWithLecturers, {
        query,
        campus,
        limit: query ? 120 : 36
      }),
    [entriesWithLecturers, query, campus]
  );

  return (
    <PageShell title="Lecturer finder" subtitle="Search a lecturer and see units taught, classes, days, times, rooms, and campuses.">
      <div className="space-y-5">
        <SearchPanel>
          <SearchBar value={query} onChange={setQuery} placeholder="Search lecturer name, unit, room, class group, or campus..." />
          <div className="mt-4 grid gap-4">
            <FilterChips label="Campus" options={meta.campuses} selected={campus} onSelect={setCampus} />
            <FilterChips
              label="Popular lecturers"
              options={popularLecturers.map(titleCaseName)}
              selected={query || "All"}
              onSelect={(value) => setQuery(value === "All" ? "" : value)}
            />
          </div>
        </SearchPanel>
        <p className="text-sm font-semibold text-muted">
          Showing <span className="text-white">{results.length}</span> lecturer matches
        </p>
        <TimetableGrid entries={results} />
      </div>
    </PageShell>
  );
}
