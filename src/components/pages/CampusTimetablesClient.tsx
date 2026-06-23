"use client";

import { useMemo, useState } from "react";
import CampusSelector from "@/components/CampusSelector";
import PageShell from "@/components/PageShell";
import SearchBar from "@/components/SearchBar";
import SearchPanel from "@/components/SearchPanel";
import FilterChips from "@/components/FilterChips";
import TimetableGrid from "@/components/TimetableGrid";
import PaginationControls from "@/components/PaginationControls";
import { searchTimetable } from "@/lib/searchTimetable";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

const PAGE_SIZE = 12;

export default function CampusTimetablesClient({ entries, meta }: { entries: TimetableEntry[]; meta: TimetableMeta }) {
  const [campus, setCampus] = useState("Ruiru Campus");
  const [query, setQuery] = useState("");
  const [day, setDay] = useState("All");
  const [page, setPage] = useState(1);

  const results = useMemo(() => searchTimetable(entries, { campus, query, day, limit: 160 }), [entries, campus, query, day]);
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = results.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const pageEnd = Math.min(currentPage * PAGE_SIZE, results.length);
  const pagedResults = useMemo(
    () => results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [results, currentPage]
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

  return (
    <PageShell title="Campus timetables" subtitle="Select Ruiru, Nairobi City, Mangu, or Pure Online and search only inside that campus timetable.">
      <div className="space-y-5">
        <CampusSelector campuses={meta.campuses} selected={campus} onSelect={updateFilter(setCampus)} />
        <SearchPanel>
          <SearchBar value={query} onChange={updateFilter(setQuery)} compact placeholder={`Search ${campus} timetable...`} />
          <div className="mt-4">
            <FilterChips label="Day" options={meta.days} selected={day} onSelect={updateFilter(setDay)} />
          </div>
        </SearchPanel>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-muted">
            Showing <span className="text-white">{pageStart}-{pageEnd}</span> of <span className="text-white">{results.length}</span> classes for {campus}
          </p>
          {totalPages > 1 ? (
            <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} label={`${campus} timetable pages`} />
          ) : null}
        </div>
        <TimetableGrid entries={pagedResults} />
        {totalPages > 1 ? (
          <div className="flex justify-center">
            <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} label={`${campus} timetable pages`} />
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}
