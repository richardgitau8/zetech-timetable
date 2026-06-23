"use client";

import type { TimetableEntry } from "@/types/timetable";
import { DAY_ORDER, daySort } from "@/lib/dateUtils";
import TimetableCard from "@/components/TimetableCard";
import EmptyState from "@/components/EmptyState";

type Props = {
  entries: TimetableEntry[];
  grouped?: boolean;
  compact?: boolean;
};

export default function TimetableGrid({ entries, grouped, compact }: Props) {
  if (!entries.length) return <EmptyState />;

  if (!grouped) {
    return (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {entries.map((entry) => (
          <TimetableCard key={entry.id} entry={entry} compact={compact} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {DAY_ORDER.filter((day) => entries.some((entry) => entry.day === day)).sort(daySort).map((day) => (
        <section key={day} className="glass-card rounded-3xl p-3">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">{day}</h3>
            <span className="text-xs font-semibold text-muted">{entries.filter((entry) => entry.day === day).length} classes</span>
          </div>
          <div className="grid gap-3 lg:grid-cols-2">
            {entries
              .filter((entry) => entry.day === day)
              .sort((a, b) => a.startTime.localeCompare(b.startTime))
              .map((entry) => (
                <TimetableCard key={entry.id} entry={entry} compact={compact} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
