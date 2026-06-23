import type { SearchFilters, TimetableEntry } from "@/types/timetable";

const STOP_WORDS = new Set(["room", "lecture", "hall", "class", "campus", "unit", "lecturer", "teacher"]);
const WHOLE_WORD_TERMS = new Set(["mba", "msc", "phd"]);

export function normaliseSearch(value: string | undefined | null) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function entrySearchText(entry: TimetableEntry) {
  return normaliseSearch(
    [
      entry.campus,
      entry.course,
      entry.classGroup,
      entry.unitCode,
      entry.unitName,
      entry.lecturer,
      entry.room,
      entry.day,
      entry.startTime,
      entry.endTime,
      entry.rawText,
      entrySearchAliases(entry)
    ].join(" ")
  );
}

function entrySearchAliases(entry: TimetableEntry) {
  const course = normaliseSearch(entry.course);
  const classGroup = normaliseSearch(entry.classGroup);
  const sourceFile = normaliseSearch(entry.source?.file);
  const sourceSheet = normaliseSearch(entry.source?.sheet);
  const aliases: string[] = [];

  if (course.includes("master of business administration") || sourceFile.includes("mba")) {
    aliases.push("mba", "mba pure online", "master business administration");
  }
  if (course.includes("master of science in information technology") || sourceSheet === "msc it") {
    aliases.push("msc it", "msc information technology", "master science information technology");
  }
  if (course.includes("master of science in computer science") || sourceSheet === "msc cs") {
    aliases.push("msc cs", "msc computer science", "master science computer science");
  }
  if (course.includes("doctor of philosophy in business administration") || sourceFile.includes("phd business administration")) {
    aliases.push("phd business administration", "phd business administration management", "doctor philosophy business administration");
  }
  if (course.includes("doctor of philosophy in computer science") || classGroup.includes("phd in computer science")) {
    aliases.push("phd computer science", "doctor philosophy computer science");
  }

  return aliases.join(" ");
}

function queryTerms(query: string | undefined) {
  return normaliseSearch(query)
    .split(" ")
    .map((term) => term.trim())
    .filter((term) => term && !STOP_WORDS.has(term));
}

function containsValue(source: string | undefined, target: string | undefined) {
  if (!target || target === "All") return true;
  return normaliseSearch(source).includes(normaliseSearch(target));
}

function matchesQuery(entry: TimetableEntry, query: string | undefined) {
  const terms = queryTerms(query);
  if (!terms.length) return true;

  const haystack = entrySearchText(entry);
  const roomDigits = normaliseSearch(entry.room).replace(/\D/g, "");
  const haystackTokens = new Set(haystack.split(" ").filter(Boolean));

  return terms.every((term) => {
    if (WHOLE_WORD_TERMS.has(term)) return haystackTokens.has(term);
    if (haystack.includes(term)) return true;
    if (/^\d+$/.test(term) && roomDigits.includes(term)) return true;
    return false;
  });
}

function scoreEntry(entry: TimetableEntry, query: string | undefined) {
  const q = normaliseSearch(query);
  if (!q) return 0;
  const classGroup = normaliseSearch(entry.classGroup);
  const unit = normaliseSearch(`${entry.unitCode ?? ""} ${entry.unitName}`);
  const lecturer = normaliseSearch(entry.lecturer);
  const room = normaliseSearch(entry.room);
  const aliases = normaliseSearch(entrySearchAliases(entry));
  let score = 0;
  if (aliases === q) score += 96;
  if (aliases.includes(q)) score += 72;
  if (classGroup === q) score += 80;
  if (classGroup.includes(q)) score += 45;
  if (unit.includes(q)) score += 35;
  if (lecturer.includes(q)) score += 24;
  if (room.includes(q)) score += 22;
  if (normaliseSearch(entry.campus).includes(q)) score += 12;
  return score;
}

export function searchTimetable(entries: TimetableEntry[], filters: SearchFilters = {}) {
  const filtered = entries.filter((entry) => {
    const slot = `${entry.startTime}-${entry.endTime}`;
    return (
      matchesQuery(entry, filters.query) &&
      containsValue(entry.campus, filters.campus) &&
      containsValue(entry.course, filters.course) &&
      containsValue(entry.classGroup, filters.classGroup) &&
      containsValue(entry.day, filters.day) &&
      containsValue(slot, filters.timeRange) &&
      containsValue(entry.lecturer, filters.lecturer) &&
      containsValue(entry.room, filters.room) &&
      containsValue(`${entry.unitCode ?? ""} ${entry.unitName}`, filters.unit)
    );
  });

  return filtered
    .sort((a, b) => {
      const scoreDiff = scoreEntry(b, filters.query) - scoreEntry(a, filters.query);
      if (scoreDiff) return scoreDiff;
      return `${a.day}${a.startTime}${a.classGroup}`.localeCompare(`${b.day}${b.startTime}${b.classGroup}`);
    })
    .slice(0, filters.limit ?? filtered.length);
}

export function uniqueOptions(entries: TimetableEntry[], key: keyof TimetableEntry) {
  return [...new Set(entries.map((entry) => entry[key]).filter(Boolean).map(String))].sort((a, b) => a.localeCompare(b));
}

export function deeEntries(entries: TimetableEntry[]) {
  return entries.filter((entry) => entry.campus === "Ruiru Campus" && entry.classGroup.toUpperCase().startsWith("DEE"));
}
