"use client";

import { useMemo, useState } from "react";
import PageShell from "@/components/PageShell";
import SearchBar from "@/components/SearchBar";
import SearchPanel from "@/components/SearchPanel";
import FilterChips from "@/components/FilterChips";
import TimetableGrid from "@/components/TimetableGrid";
import { searchTimetable } from "@/lib/searchTimetable";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

export default function RoomFinderClient({ entries, meta }: { entries: TimetableEntry[]; meta: TimetableMeta }) {
  const [query, setQuery] = useState("");
  const [campus, setCampus] = useState("All");
  const roomsWithClasses = useMemo(() => entries.filter((entry) => entry.room), [entries]);
  const popularRooms = ["L203", "A003", "L121", "ONLINE", "Workshop", "ICT 1"].filter((room) => meta.rooms.includes(room));

  const results = useMemo(
    () =>
      searchTimetable(roomsWithClasses, {
        query,
        campus,
        limit: query ? 120 : 36
      }),
    [roomsWithClasses, query, campus]
  );

  return (
    <PageShell title="Room finder" subtitle="Search a room or lecture hall and see which classes are scheduled there, with day, time, lecturer, course, and campus.">
      <div className="space-y-5">
        <SearchPanel>
          <SearchBar value={query} onChange={setQuery} placeholder="Search room, lecture hall, lab, online, or workshop..." />
          <div className="mt-4 grid gap-4">
            <FilterChips label="Campus" options={meta.campuses} selected={campus} onSelect={setCampus} />
            <FilterChips label="Popular rooms" options={popularRooms} selected={query || "All"} onSelect={(value) => setQuery(value === "All" ? "" : value)} />
          </div>
        </SearchPanel>
        <p className="text-sm font-semibold text-muted">
          Showing <span className="text-white">{results.length}</span> room matches
        </p>
        <TimetableGrid entries={results} />
      </div>
    </PageShell>
  );
}
