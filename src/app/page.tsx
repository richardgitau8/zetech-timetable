import Link from "next/link";
import Hero from "@/components/Hero";
import RickiiSection from "@/components/RickiiSection";
import SectionHeader from "@/components/SectionHeader";
import TimetableGrid from "@/components/TimetableGrid";
import timetableData from "@/data/timetable.json";
import timetableMeta from "@/data/timetable-meta.json";
import { deeEntries, searchTimetable } from "@/lib/searchTimetable";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";

const entries = timetableData as TimetableEntry[];
const meta = timetableMeta as TimetableMeta;
const FIRST_YEAR_DEE_GROUPS = ["DEE Y1S1", "DEE Y1S2"];
const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function HomePage() {
  const dee = deeEntries(entries);
  const firstYearDee = searchTimetable(dee, { limit: 200 })
    .filter((entry) => FIRST_YEAR_DEE_GROUPS.includes(entry.classGroup))
    .sort((a, b) => {
      const dayDiff = DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day);
      if (dayDiff) return dayDiff;
      return `${a.startTime}${a.classGroup}${a.unitName}`.localeCompare(`${b.startTime}${b.classGroup}${b.unitName}`);
    })
    .slice(0, 6);

  return (
    <main>
      <Hero entries={entries} meta={meta} />
      <RickiiSection />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeader
          title="DEE Y1S1 and Y1S2 - Ruiru Campus"
          subtitle="Fast access for first-year Diploma in Electrical Engineering students."
          action={
            <div className="flex flex-wrap gap-2">
              {FIRST_YEAR_DEE_GROUPS.map((group) => (
                <Link
                  key={group}
                  href={`/electrical-engineering?group=${encodeURIComponent(group)}`}
                  className="interactive-lift inline-flex h-10 items-center rounded-full border border-zetech/45 bg-zetech/10 px-4 text-sm font-black text-zetech transition hover:bg-zetech hover:text-ink"
                >
                  Open {group}
                </Link>
              ))}
            </div>
          }
        />
        <TimetableGrid entries={firstYearDee} compact />
      </section>
    </main>
  );
}
