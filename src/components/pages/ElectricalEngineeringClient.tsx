"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, Clock3 } from "lucide-react";
import PageShell from "@/components/PageShell";
import SearchBar from "@/components/SearchBar";
import SearchPanel from "@/components/SearchPanel";
import FilterChips from "@/components/FilterChips";
import SectionHeader from "@/components/SectionHeader";
import TimetableCard from "@/components/TimetableCard";
import TimetableGrid from "@/components/TimetableGrid";
import EmptyState from "@/components/EmptyState";
import PaginationControls from "@/components/PaginationControls";
import { deeEntries, normaliseSearch, searchTimetable } from "@/lib/searchTimetable";
import { entriesForToday, getNextLesson } from "@/lib/dateUtils";
import type { TimetableEntry } from "@/types/timetable";

const shortcuts = ["DEE Y1S1", "DEE Y1S2", "DEE Y2S1", "DEE Y2S2", "DEE Y3S1", "DEE Y3S2", "DEE MOD 1", "DEE MOD 2", "DEE MOD 3"];
const PAGE_SIZE = 12;

export default function ElectricalEngineeringClient({ entries, initialGroup }: { entries: TimetableEntry[]; initialGroup: string }) {
  const dee = useMemo(() => deeEntries(entries), [entries]);
  const groups = useMemo(() => [...new Set(dee.map((entry) => entry.classGroup))].sort(), [dee]);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState(initialGroup || "All");
  const [day, setDay] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const groupQuery = group === "All" ? "" : group;
    return searchTimetable(dee, { query, day, limit: 200 }).filter((entry) => {
      if (!groupQuery) return true;
      return normaliseSearch(entry.classGroup).includes(normaliseSearch(groupQuery));
    });
  }, [dee, query, group, day]);

  const today = entriesForToday(dee);
  const next = getNextLesson(filtered.length ? filtered : dee);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = filtered.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const pageEnd = Math.min(currentPage * PAGE_SIZE, filtered.length);
  const pagedEntries = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage]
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
    <PageShell
      title="Diploma in Electrical Engineering"
      subtitle="A focused Ruiru Campus timetable view for DEE students: class groups, today, next lesson, rooms, lecturers, and the full week."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(320px,380px)_minmax(0,1fr)] xl:grid-cols-[minmax(360px,420px)_minmax(0,1fr)]">
        <aside className="min-w-0 space-y-4">
          {next ? (
            <div className="glass-card rounded-3xl p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zetech">
                <Clock3 size={17} />
                Next upcoming lesson
              </div>
              <TimetableCard entry={next} compact />
            </div>
          ) : null}

          <div className="glass-card rounded-3xl p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zetech">
              <CalendarCheck size={17} />
              Today&apos;s lessons
            </div>
            <div className="grid gap-3">
              {today.length ? today.slice(0, 4).map((entry) => <TimetableCard key={entry.id} entry={entry} compact />) : <EmptyState title="No DEE lessons today." message="Use the weekly timetable to check the next active class day." />}
            </div>
          </div>
        </aside>

        <section className="min-w-0 space-y-5">
          <SearchPanel>
            <SearchBar value={query} onChange={updateFilter(setQuery)} placeholder="Search within DEE by unit, lecturer, room, class, or day..." />
            <div className="mt-4 grid gap-4">
              <FilterChips label="Important groups" options={shortcuts} selected={group} onSelect={updateFilter(setGroup)} />
              <FilterChips label="Day selector" options={["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]} selected={day} onSelect={updateFilter(setDay)} />
              <FilterChips label="Exact class groups" options={groups} selected={group} onSelect={updateFilter(setGroup)} />
            </div>
          </SearchPanel>

          <SectionHeader
            title="Weekly timetable view"
            subtitle={`Showing ${pageStart}-${pageEnd} of ${filtered.length} matching DEE lessons`}
            action={totalPages > 1 ? <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} label="DEE weekly timetable pages" /> : null}
          />
          <TimetableGrid entries={pagedEntries} grouped compact />

          {totalPages > 1 ? (
            <div className="flex justify-center">
              <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} label="DEE weekly timetable pages" />
            </div>
          ) : null}
        </section>
      </div>
    </PageShell>
  );
}
