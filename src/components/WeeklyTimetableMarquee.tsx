"use client";

import { motion } from "framer-motion";
import type { TimetableEntry } from "@/types/timetable";

const TARGET_GROUPS = ["DEE Y1S1", "DEE Y1S2"];
const TARGET_COURSE = "Diploma in Electrical Engineering";
const TARGET_CAMPUS = "Ruiru Campus";

function timetableMatches(entry: TimetableEntry) {
  return entry.campus === TARGET_CAMPUS && entry.course === TARGET_COURSE && TARGET_GROUPS.includes(entry.classGroup);
}

function fallbackMatches(entry: TimetableEntry) {
  return TARGET_GROUPS.includes(entry.classGroup);
}

function sortWeeklyEntries(a: TimetableEntry, b: TimetableEntry) {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const dayDiff = days.indexOf(a.day) - days.indexOf(b.day);
  if (dayDiff) return dayDiff;
  return `${a.startTime}${a.classGroup}${a.unitName}`.localeCompare(`${b.startTime}${b.classGroup}${b.unitName}`);
}

function deeWeeklyEntries(entries: TimetableEntry[]) {
  const exactMatches = entries.filter(timetableMatches);
  return (exactMatches.length ? exactMatches : entries.filter(fallbackMatches)).sort(sortWeeklyEntries);
}

export default function WeeklyTimetableMarquee({ entries }: { entries: TimetableEntry[] }) {
  const weeklyEntries = deeWeeklyEntries(entries);

  if (!weeklyEntries.length) {
    return (
      <div className="glass-card rounded-3xl px-5 py-4 text-sm font-semibold text-muted">
        DEE Y1S1 and DEE Y1S2 weekly timetable will appear here once the timetable data is loaded.
      </div>
    );
  }

  const marqueeEntries = [...weeklyEntries, ...weeklyEntries, ...weeklyEntries];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.34, ease: "easeOut" }}
      className="glass-card group relative overflow-hidden rounded-3xl border-zetech/15 py-3"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080808] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080808] to-transparent" />
      <div className="thin-scrollbar flex overflow-x-auto md:overflow-hidden">
        <div className="hero-marquee flex min-w-max items-center gap-3 px-3 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {marqueeEntries.map((entry, index) => (
            <MarqueeItem key={`${entry.id}-${index}`} entry={entry} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function MarqueeItem({ entry }: { entry: TimetableEntry }) {
  return (
    <div className="flex min-w-max items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.035] px-4 py-3 text-sm text-white/82 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
      <span className="rounded-full border border-zetech/35 bg-zetech/15 px-3 py-1 text-xs font-black text-zetech">{entry.classGroup}</span>
      <span className="h-1.5 w-1.5 rounded-full bg-zetech/70" />
      <span className="font-bold text-white">{entry.day}</span>
      <span className="text-white/35">•</span>
      <span>{entry.startTime} - {entry.endTime}</span>
      <span className="text-white/35">•</span>
      <span className="max-w-[240px] truncate font-semibold text-white">{entry.unitName}</span>
      <span className="text-white/35">•</span>
      <span className="max-w-[160px] truncate">{entry.room || "Room TBA"}</span>
      <span className="text-white/35">•</span>
      <span className="max-w-[180px] truncate">{entry.lecturer || "Lecturer TBA"}</span>
    </div>
  );
}
