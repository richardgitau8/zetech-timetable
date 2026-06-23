"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import PageShell from "@/components/PageShell";
import SearchBar from "@/components/SearchBar";
import SearchPanel from "@/components/SearchPanel";
import SelectField from "@/components/SelectField";
import TimetableGrid from "@/components/TimetableGrid";
import FilterChips from "@/components/FilterChips";
import PaginationControls from "@/components/PaginationControls";
import { searchTimetable, uniqueOptions } from "@/lib/searchTimetable";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

type Props = {
  entries: TimetableEntry[];
  meta: TimetableMeta;
  initialQuery: string;
  initialCampus: string;
  initialDay: string;
};

const PAGE_SIZE = 12;

export default function SearchPageClient({ entries, meta, initialQuery, initialCampus, initialDay }: Props) {
  const [query, setQuery] = useState(initialQuery);
  const [campus, setCampus] = useState(initialCampus || "All");
  const [course, setCourse] = useState("All");
  const [classGroup, setClassGroup] = useState("All");
  const [day, setDay] = useState(initialDay || "All");
  const [timeRange, setTimeRange] = useState("All");
  const [lecturer, setLecturer] = useState("All");
  const [room, setRoom] = useState("All");
  const [unit, setUnit] = useState("All");
  const [page, setPage] = useState(1);

  const scopedEntries = useMemo(
    () =>
      searchTimetable(entries, {
        query,
        campus,
        course,
        classGroup,
        day,
        timeRange,
        lecturer,
        room,
        unit,
        limit: 120
      }),
    [entries, query, campus, course, classGroup, day, timeRange, lecturer, room, unit]
  );

  const classGroupOptions = useMemo(() => uniqueOptions(entries.filter((entry) => campus === "All" || entry.campus === campus), "classGroup"), [entries, campus]);
  const unitOptions = useMemo(
    () => [...new Set(entries.map((entry) => `${entry.unitCode ? `${entry.unitCode} - ` : ""}${entry.unitName}`))].sort((a, b) => a.localeCompare(b)),
    [entries]
  );
  const totalPages = Math.max(1, Math.ceil(scopedEntries.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = scopedEntries.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const pageEnd = Math.min(currentPage * PAGE_SIZE, scopedEntries.length);
  const pagedEntries = useMemo(
    () => scopedEntries.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [scopedEntries, currentPage]
  );

  function updateFilter(setter: (value: string) => void) {
    return (value: string) => {
      setter(value);
      setPage(1);
    };
  }

  function goToPage(nextPage: number) {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  }

  function reset() {
    setQuery("");
    setCampus("All");
    setCourse("All");
    setClassGroup("All");
    setDay("All");
    setTimeRange("All");
    setLecturer("All");
    setRoom("All");
    setUnit("All");
    setPage(1);
  }

  return (
    <PageShell
      title="Search timetable"
      subtitle="Search unit, lecturer, room, class, campus, or day across every normalized Zetech timetable entry."
      aside={
        <button
          type="button"
          onClick={reset}
          className="interactive-lift inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-white/[0.045] px-4 text-sm font-bold text-white transition hover:border-zetech"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      }
    >
      <SearchPanel>
        <SearchBar value={query} onChange={updateFilter(setQuery)} placeholder="Search timetable..." />
        <div className="mt-4 grid gap-4">
          <FilterChips label="Campus" options={meta.campuses} selected={campus} onSelect={updateFilter(setCampus)} />
          <FilterChips label="Day" options={meta.days} selected={day} onSelect={updateFilter(setDay)} />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <SelectField label="Course" value={course} options={meta.courses} onChange={updateFilter(setCourse)} />
            <SelectField label="Class/group" value={classGroup} options={classGroupOptions} onChange={updateFilter(setClassGroup)} />
            <SelectField label="Time range" value={timeRange} options={meta.timeSlots} onChange={updateFilter(setTimeRange)} />
            <SelectField label="Room" value={room} options={meta.rooms} onChange={updateFilter(setRoom)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <SelectField label="Lecturer" value={lecturer} options={meta.lecturers} onChange={updateFilter(setLecturer)} />
            <SelectField label="Unit" value={unit} options={unitOptions} onChange={updateFilter(setUnit)} />
          </div>
        </div>
      </SearchPanel>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-muted">
          Showing <span className="text-white">{pageStart}-{pageEnd}</span> of <span className="text-white">{scopedEntries.length}</span> results
        </p>
        <div className="flex items-center gap-3">
          <p className="hidden text-sm text-muted sm:block">{meta.totalEntries} entries indexed</p>
          {totalPages > 1 ? <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} /> : null}
        </div>
      </div>

      <div className="mt-4">
        <TimetableGrid entries={pagedEntries} />
      </div>

      {totalPages > 1 ? (
        <div className="mt-5 flex justify-center">
          <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
        </div>
      ) : null}
    </PageShell>
  );
}
