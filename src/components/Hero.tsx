"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, Clock3, MapPin, Search, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import type { TimetableEntry, TimetableMeta } from "@/types/timetable";
import SearchBar from "@/components/SearchBar";
import WeeklyTimetableMarquee from "@/components/WeeklyTimetableMarquee";
import InteractiveParticles from "@/components/InteractiveParticles";
import { titleCaseName } from "@/lib/display";

const TARGET_GROUPS = ["DEE Y1S1", "DEE Y1S2"];
const TARGET_COURSE = "Diploma in Electrical Engineering";
const TARGET_CAMPUS = "Ruiru Campus";
const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function exactDeeMatch(entry: TimetableEntry) {
  return entry.campus === TARGET_CAMPUS && entry.course === TARGET_COURSE && TARGET_GROUPS.includes(entry.classGroup);
}

function fallbackDeeMatch(entry: TimetableEntry) {
  return TARGET_GROUPS.includes(entry.classGroup);
}

function sortWeeklyEntries(a: TimetableEntry, b: TimetableEntry) {
  const dayDiff = DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day);
  if (dayDiff) return dayDiff;
  return `${a.startTime}${a.classGroup}${a.unitName}`.localeCompare(`${b.startTime}${b.classGroup}${b.unitName}`);
}

function getWeeklyPreviewEntries(entries: TimetableEntry[]) {
  const exact = entries.filter(exactDeeMatch);
  return (exact.length ? exact : entries.filter(fallbackDeeMatch)).sort(sortWeeklyEntries);
}

export default function Hero({ entries, meta }: { entries: TimetableEntry[]; meta: TimetableMeta }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("DEE Y1S1");
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5, active: false });
  const weeklyEntries = useMemo(() => getWeeklyPreviewEntries(entries), [entries]);
  const previewEntries = weeklyEntries.filter((entry) => entry.classGroup === selectedGroup).slice(0, 4);

  function runSearch(nextQuery = query) {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    router.push(`/search?${params.toString()}`);
  }

  function viewWeeklyTimetable() {
    router.push(`/electrical-engineering?group=${encodeURIComponent(selectedGroup)}`);
  }

  return (
    <section
      className="relative mx-auto max-w-7xl overflow-hidden px-4 pb-12 pt-10 sm:px-6 sm:pt-16 lg:px-8"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: (event.clientX - rect.left) / rect.width,
          y: (event.clientY - rect.top) / rect.height,
          active: true
        });
      }}
      onMouseLeave={() => setPointer((current) => ({ ...current, active: false }))}
    >
      <InteractiveParticles pointer={pointer} />
      <div className="pointer-events-none absolute left-[-12rem] top-12 h-[32rem] w-[32rem] rounded-full bg-zetech/12 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10rem] top-16 h-[28rem] w-[28rem] rounded-full bg-white/[0.035] blur-3xl" />

      <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="min-w-0 rounded-[2rem] border border-white/[0.06] bg-white/[0.025] p-5 shadow-[0_28px_90px_rgba(0,0,0,0.3)] backdrop-blur-sm sm:p-7 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-0"
        >
          <h1 className="max-w-[12ch] text-[3.05rem] font-black leading-[0.92] text-white sm:text-[4.8rem] lg:text-[6.3rem]">
            <span className="block">Find Your</span>
            <span className="block">Zetech Classes</span>
            <span className="font-serif-emphasis mt-1 block text-[0.9em] font-semibold italic leading-none text-zetech sm:mt-2">Instantly</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-base leading-7 text-white/68 sm:text-lg"
          >
            Search DEE classes, rooms, lecturers, and weekly schedules without scrolling through endless timetable sheets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.2, ease: "easeOut" }}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => runSearch()}
              className="green-glow inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-zetech px-6 py-4 text-sm font-black text-ink transition hover:bg-white sm:w-auto"
            >
              <Search size={18} />
              Search Timetable
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -4, scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              onClick={viewWeeklyTimetable}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-6 py-4 text-sm font-black text-white shadow-[0_18px_50px_rgba(0,0,0,0.26)] backdrop-blur-xl transition hover:border-zetech/55 hover:bg-zetech/10 sm:w-auto"
            >
              <span className="truncate">View DEE Weekly Timetable</span>
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.28, ease: "easeOut" }}
            className="mt-6 max-w-2xl"
          >
            <SearchBar value={query} onChange={setQuery} onSubmit={() => runSearch()} placeholder="Search timetable..." />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.34, ease: "easeOut" }}
            className="mt-5 grid gap-3 sm:grid-cols-3"
          >
            <HeroMetric icon={<CalendarDays size={17} />} label="Weekly DEE" value={`${weeklyEntries.length || meta.totalEntries} classes`} />
            <HeroMetric icon={<MapPin size={17} />} label="Campus" value="Ruiru" />
            <HeroMetric icon={<UserRound size={17} />} label="Groups" value="Y1S1 + Y1S2" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.58, delay: 0.12, ease: "easeOut" }}
          className="glass-card min-w-0 rounded-[2rem] p-4 shadow-[0_32px_110px_rgba(0,0,0,0.42)] sm:p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">DEE Weekly Preview</h2>
              <p className="mt-2 text-sm leading-6 text-white/60">Ruiru Campus weekly classes from the loaded timetable.</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-zetech/30 bg-zetech/10 px-3 py-2 text-xs font-black uppercase tracking-[0.12em] text-zetech">
              <Clock3 size={15} />
              Live data
            </span>
          </div>

          <div className="mt-5 flex gap-2">
            {TARGET_GROUPS.map((group) => (
              <motion.button
                key={group}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedGroup(group)}
                className={`rounded-full border px-4 py-2 text-sm font-black transition ${
                  selectedGroup === group
                    ? "border-zetech/60 bg-zetech text-ink shadow-[0_0_34px_rgba(0,200,83,0.22)]"
                    : "border-white/10 bg-white/[0.04] text-white/62 hover:border-zetech/40 hover:text-white"
                }`}
              >
                {group}
              </motion.button>
            ))}
          </div>

          <div className="mt-5 grid gap-3">
            {previewEntries.length ? (
              previewEntries.map((entry, index) => <PreviewClassCard key={entry.id} entry={entry} index={index} />)
            ) : (
              <div className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-5 text-sm font-semibold leading-6 text-muted">
                DEE Y1S1 and DEE Y1S2 weekly timetable will appear here once the timetable data is loaded.
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="relative mt-6">
        <WeeklyTimetableMarquee entries={entries} />
      </div>
    </section>
  );
}

function HeroMetric({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4">
      <span className="text-zetech">{icon}</span>
      <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-white/42">{label}</p>
      <p className="mt-1 text-sm font-black text-white">{value}</p>
    </div>
  );
}

function PreviewClassCard({ entry, index }: { entry: TimetableEntry; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: 0.2 + index * 0.045, ease: "easeOut" }}
      className="group rounded-3xl border border-white/[0.08] bg-white/[0.04] p-4 transition hover:border-zetech/45 hover:bg-zetech/10"
    >
      <div className="flex items-start gap-4">
        <div className="w-20 shrink-0 rounded-2xl border border-zetech/20 bg-zetech/10 px-3 py-3 text-center">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-zetech">{entry.day.slice(0, 3)}</p>
          <p className="mt-1 text-xs font-semibold leading-5 text-white/72">
            {entry.startTime}
            <br />
            {entry.endTime}
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {entry.unitCode ? <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs font-black text-zetech">{entry.unitCode}</span> : null}
            <span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs font-bold text-white/52">{entry.classGroup}</span>
          </div>
          <h3 className="mt-2 text-base font-black leading-6 text-white">{entry.unitName}</h3>
          <p className="mt-2 text-sm leading-6 text-white/58">
            {entry.room || "Room TBA"} <span className="text-zetech/70">•</span> {titleCaseName(entry.lecturer) || "Lecturer TBA"}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
