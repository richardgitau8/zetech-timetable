"use client";

import { CalendarDays, Clock, DoorOpen, GraduationCap, MapPin, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { TimetableEntry } from "@/types/timetable";
import { formatTimeRange } from "@/lib/dateUtils";
import { titleCaseName } from "@/lib/display";

type Props = {
  entry: TimetableEntry;
  compact?: boolean;
};

export default function TimetableCard({ entry, compact }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="glass-card rounded-2xl p-4 transition hover:border-zetech/35 hover:shadow-[0_24px_80px_rgba(0,0,0,0.42),0_0_38px_rgba(0,200,83,0.08)]"
    >
      <div className="flex flex-wrap gap-2">
        <Badge icon={<MapPin size={13} />} label={entry.campus} />
        <Badge icon={<CalendarDays size={13} />} label={entry.day} />
        <Badge icon={<Clock size={13} />} label={formatTimeRange(entry)} />
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zetech">{entry.unitCode ?? entry.classGroup}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug text-white">{entry.unitName}</h3>
        {!compact ? <p className="mt-2 text-sm leading-6 text-muted">{entry.course}</p> : null}
      </div>

      <div className="mt-4 grid gap-2 text-sm text-muted sm:grid-cols-2">
        <Info icon={<GraduationCap size={15} />} label="Class" value={entry.classGroup} />
        <Info icon={<UserRound size={15} />} label="Lecturer" value={titleCaseName(entry.lecturer) || "Not listed"} />
        <Info icon={<DoorOpen size={15} />} label="Room" value={entry.room ?? "Not listed"} />
        <Info icon={<Clock size={15} />} label="Time" value={formatTimeRange(entry)} />
      </div>
    </motion.article>
  );
}

function Badge({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-line bg-black/35 px-2.5 py-1 text-xs font-semibold text-white">
      {icon}
      {label}
    </span>
  );
}

function Info({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-start gap-2">
      <span className="mt-0.5 text-zetech">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
        <span className="block break-words text-white">{value}</span>
      </span>
    </div>
  );
}
