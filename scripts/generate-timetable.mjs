import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import XLSX from "xlsx";

const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, "src", "data");
const DOWNLOADS_DIR =
  process.env.TIMETABLE_SOURCE_DIR ||
  path.join(process.env.USERPROFILE || process.env.HOME || "", "Downloads");

const SOURCE_FILES = [
  {
    campus: "Mangu Campus",
    fileName: "MANGU CAMPUS MAY TO AUGUST 2026 UPDATED DRAFT TEACHING TIMETABLE.xlsx"
  },
  {
    campus: "Nairobi City Campus",
    fileName: "NAIROBI CITY CAMPUS MAY TO AUGUST 2026 UPDATED DRAFT TEACHING TIMETABLE.xlsx"
  },
  {
    campus: "Pure Online",
    fileName: "PURE ONLINE MAY TO AUGUST 2026 UPDATED DRAFT TEACHING TIMETABLE.xlsx",
    layout: "online"
  },
  {
    campus: "Ruiru Campus",
    fileName: "RUIRU CAMPUS MAY TO AUGUST 2026 UPDATED DRAFT TEACHING TIMETABLE.xlsx"
  },
  {
    campus: "Pure Online",
    fileName: "MBA PURE ONLINE.xlsx",
    layout: "online"
  },
  {
    campus: "Pure Online",
    fileName: "MSC IT and Computer Science.xlsx",
    layout: "online"
  },
  {
    campus: "Pure Online",
    fileName: "PHD BUSINESS ADMINISTRATION.xlsx",
    layout: "online"
  },
  {
    campus: "Pure Online",
    fileName: "PHD COMPUTER SCIENCE.xlsx",
    layout: "online"
  }
];

const DAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];

const COURSE_NAMES = {
  BAF: "Bachelor of Accounting and Finance",
  BAJ: "Bachelor of Arts in Journalism",
  BBAM: "Bachelor of Business Administration and Management",
  BBIT: "Bachelor of Business Information Technology",
  BCOM: "Bachelor of Commerce",
  BCS: "Bachelor of Computer Science",
  BED: "Bachelor of Education",
  BES: "Bachelor of Environmental Studies",
  BHTM: "Bachelor of Hospitality and Tourism Management",
  BIRD: "Bachelor of International Relations and Diplomacy",
  BMDC: "Bachelor of Media and Digital Communication",
  BPSM: "Bachelor of Purchasing and Supply Management",
  BPSY: "Bachelor of Psychology",
  BSCIT: "Bachelor of Science in Information Technology",
  BSE: "Bachelor of Software Engineering",
  BSN: "Bachelor of Science in Nursing",
  BST: "Bachelor of Science in Telecommunication",
  CBM: "Certificate in Business Management",
  CCF: "Certificate in Community Development",
  CEE: "Certificate in Electrical and Electronics Engineering",
  CFB: "Certificate in Finance and Banking",
  CICT: "Certificate in Information Communication Technology",
  CJMS: "Certificate in Journalism and Media Studies",
  DCMS: "Diploma in Communication and Media Studies",
  DEE: "Diploma in Electrical Engineering",
  DFT: "Diploma in Fashion and Textile Design",
  DSE: "Diploma in Software Engineering"
};

const UNIT_CODE_RE = /\b[A-Z]{2,5}\s*\d{3,4}[A-Z]?\b/;
const ROOM_PATTERNS = [
  /\bSELF\s*PACED(?:\s*LEARNING)?$/i,
  /\bBLENDED$/i,
  /\bONLINE$/i,
  /\b(?:SKILLS?\s+LABORATORY|LABORATORY\s+[A-Z][A-Za-z]+|WORKSHOP)$/i,
  /\b(?:ICT\s*\d+|LH\d{2,4}|PG\d+|ST\d{3,4}|P\d{3,4}|[AL]\d{3}[A-Z]?|[A-Z]{1,3}\d{1,4}[A-Z]?)(?:\s+LAB)?$/i
];

function flat(value) {
  return String(value ?? "")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n+/g, " ")
    .trim();
}

function rawCell(sheet, row, col) {
  const address = XLSX.utils.encode_cell({ r: row, c: col });
  const cell = sheet[address];
  if (!cell) return "";
  return String(cell.w ?? cell.v ?? "").trim();
}

function dayFromText(value) {
  const text = flat(value).toLowerCase();
  return DAY_NAMES.find((day) => text.startsWith(day.toLowerCase()));
}

function normaliseTimePart(value) {
  const upper = String(value)
    .toUpperCase()
    .replace(/HRS?/g, "")
    .replace(/\s+/g, "")
    .trim();
  const suffix = upper.endsWith("AM") || upper.endsWith("PM") ? upper.slice(-2) : "";
  const bare = suffix ? upper.slice(0, -2) : upper;
  let hour = 0;
  let minute = 0;

  if (/^\d{3,4}$/.test(bare)) {
    hour = Number(bare.slice(0, -2));
    minute = Number(bare.slice(-2));
  } else if (/^\d{1,2}[:.]\d{2}$/.test(bare)) {
    const [h, m] = bare.split(/[:.]/);
    hour = Number(h);
    minute = Number(m);
  } else if (/^\d{1,2}$/.test(bare)) {
    hour = Number(bare);
  } else {
    return "";
  }

  if (suffix === "PM" && hour < 12) hour += 12;
  if (suffix === "AM" && hour === 12) hour = 0;

  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function parseTimeRange(value) {
  const text = flat(value).replace(/[–—]/g, "-").toUpperCase();
  const match = text.match(
    /(\d{1,2}(?::?\d{2})?|\d{3,4})\s*-\s*(\d{1,2}(?::?\d{2})?|\d{3,4})\s*(HRS?|AM|PM)?/
  );
  if (!match) return null;
  const suffix = match[3] && match[3] !== "HRS" && match[3] !== "HR" ? match[3] : "";
  const startTime = normaliseTimePart(`${match[1]}${suffix}`);
  const endTime = normaliseTimePart(`${match[2]}${suffix}`);
  if (!startTime || !endTime) return null;
  return { startTime, endTime };
}

function parseDayTime(value) {
  const day = dayFromText(value);
  const range = parseTimeRange(value);
  if (!day || !range) return null;
  return { day, ...range };
}

function isGroupRow(value) {
  const text = flat(value);
  const upper = text.toUpperCase();
  if (!text || upper.includes("TIMETABLE") || upper === "UNIT") return false;
  if (dayFromText(text) || parseTimeRange(text)) return false;
  return /\b(?:Y\dS\d|MOD\s*\d|TERM\s*\d|YEAR\s*\d|STAGE\s*\d)\b/i.test(text);
}

function courseForClassGroup(classGroup) {
  const group = flat(classGroup);
  const upper = group.toUpperCase();
  if (upper.startsWith("MASTER OF BUSINESS ADMINISTRATION")) return "Master of Business Administration";
  if (upper.startsWith("MSC INFORMATION TECHNOLOGY")) return "Master of Science in Information Technology";
  if (upper.startsWith("MSC COMPUTER SCIENCE")) return "Master of Science in Computer Science";
  if (upper.startsWith("DOCTOR OF PHILOSOPHY IN BUSINESS ADMINISTRATION")) return "Doctor of Philosophy in Business Administration and Management";
  if (upper.startsWith("PHD IN COMPUTER SCIENCE")) return "Doctor of Philosophy in Computer Science";

  const prefix = group.split(/\s+/)[0]?.toUpperCase() || "Programme";
  return COURSE_NAMES[prefix] || `${prefix} Programme`;
}

function makeMergeLookup(merges = []) {
  const lookup = new Map();
  for (const merge of merges) {
    for (let row = merge.s.r; row <= merge.e.r; row += 1) {
      for (let col = merge.s.c; col <= merge.e.c; col += 1) {
        lookup.set(`${row}:${col}`, merge);
      }
    }
  }
  return lookup;
}

function isMergeStart(merge, row, col) {
  return !merge || (merge.s.r === row && merge.s.c === col);
}

function getTimeSlots(sheet, row, range) {
  const slots = [];
  for (let col = 1; col <= range.e.c; col += 1) {
    const label = flat(rawCell(sheet, row, col));
    const parsed = parseTimeRange(label);
    if (parsed) slots.push({ col, label, ...parsed });
  }
  return slots;
}

function extractRoom(text) {
  const source = flat(text);
  for (const pattern of ROOM_PATTERNS) {
    const match = source.match(pattern);
    if (!match) continue;
    const room = flat(match[0]).replace(/^\s*-\s*/, "").replace(/\s+/g, " ");
    const rest = flat(source.slice(0, match.index).replace(/\s*-\s*$/, ""));
    return { room, rest };
  }
  return { room: undefined, rest: source };
}

function inferNamePrefix(text) {
  const tokens = flat(text).split(/\s+/);
  const nameTokens = [];
  for (const token of tokens) {
    const plain = token.replace(/[.,]/g, "");
    const isTitle = /^(DR|MR|MRS|MS|PROF)$/i.test(plain);
    const isUpperName = /[A-Z]/.test(plain) && plain.length > 1 && plain === plain.toUpperCase();
    if ((isTitle || isUpperName) && nameTokens.length < 5) {
      nameTokens.push(token);
      continue;
    }
    break;
  }
  if (nameTokens.length >= 2) {
    const lecturer = nameTokens.join(" ");
    const rest = flat(tokens.slice(nameTokens.length).join(" "));
    if (rest) return { lecturer, rest };
  }
  return { lecturer: undefined, rest: flat(text) };
}

function parseLesson(raw) {
  const text = flat(raw);
  if (!text) return null;

  const codeMatch = text.match(UNIT_CODE_RE);
  if (codeMatch) {
    const unitCode = codeMatch[0].replace(/\s+/g, " ").toUpperCase();
    const lecturer = flat(text.slice(0, codeMatch.index)) || undefined;
    const afterCode = flat(text.slice((codeMatch.index ?? 0) + codeMatch[0].length));
    const { room, rest } = extractRoom(afterCode);
    return {
      unitCode,
      unitName: rest || afterCode || unitCode,
      lecturer,
      room,
      rawText: text
    };
  }

  const { room, rest } = extractRoom(text);
  const inferred = inferNamePrefix(rest);
  return {
    unitName: inferred.rest || text,
    lecturer: inferred.lecturer,
    room,
    rawText: text
  };
}

function splitLessons(raw) {
  const lines = String(raw ?? "")
    .replace(/\r/g, "\n")
    .split(/\n+/)
    .map((line) => flat(line))
    .filter(Boolean);
  const codedLines = lines.filter((line) => UNIT_CODE_RE.test(line)).length;
  if (lines.length > 1 && codedLines > 1) return lines;
  return [flat(raw)].filter(Boolean);
}

function entryId(parts) {
  const seed = parts.map((part) => flat(part)).join("|");
  return crypto.createHash("sha1").update(seed).digest("hex").slice(0, 14);
}

function createEntry({ campus, classGroup, day, startTime, endTime, raw, sourceFile, sheetName, row, col, itemIndex }) {
  const lesson = parseLesson(raw);
  if (!lesson) return null;
  return {
    id: entryId([campus, classGroup, day, startTime, endTime, raw, row, col, itemIndex]),
    campus,
    course: courseForClassGroup(classGroup),
    classGroup,
    unitCode: lesson.unitCode,
    unitName: lesson.unitName,
    lecturer: lesson.lecturer,
    room: lesson.room,
    day,
    startTime,
    endTime,
    rawText: lesson.rawText,
    source: {
      file: sourceFile,
      sheet: sheetName,
      row: row + 1,
      column: col + 1
    }
  };
}

function readLessonCell(sheet, row, col, mergeLookup) {
  const merge = mergeLookup.get(`${row}:${col}`);
  if (merge && !isMergeStart(merge, row, col)) {
    return { text: "", merge, skip: true };
  }
  return { text: rawCell(sheet, row, col), merge, skip: false };
}

function parsePhysicalCampus({ campus, fileName }, sheet, range, sheetName) {
  const entries = [];
  const blocks = [];
  const mergeLookup = makeMergeLookup(sheet["!merges"]);

  for (let row = range.s.r; row <= range.e.r; row += 1) {
    const group = flat(rawCell(sheet, row, 0));
    if (!isGroupRow(group)) continue;

    const timeRow = row + 1;
    const timeSlots = getTimeSlots(sheet, timeRow, range);
    if (!timeSlots.length) continue;
    const block = {
      campus,
      classGroup: group,
      course: courseForClassGroup(group),
      headerRow: row + 1,
      timeSlots: timeSlots.map((slot) => `${slot.startTime}-${slot.endTime}`)
    };
    blocks.push(block);

    let dayRow = timeRow + 1;
    while (dayRow <= range.e.r) {
      const firstCell = flat(rawCell(sheet, dayRow, 0));
      if (isGroupRow(firstCell)) break;
      const day = dayFromText(firstCell);
      if (!day) {
        dayRow += 1;
        continue;
      }

      for (let index = 0; index < timeSlots.length; index += 1) {
        const slot = timeSlots[index];
        const cell = readLessonCell(sheet, dayRow, slot.col, mergeLookup);
        if (cell.skip || !flat(cell.text)) continue;

        let startTime = slot.startTime;
        let endTime = slot.endTime;
        let endIndex = index;

        if (cell.merge && cell.merge.e.c > slot.col) {
          const covered = timeSlots.filter((candidate) => candidate.col >= cell.merge.s.c && candidate.col <= cell.merge.e.c);
          if (covered.length) {
            startTime = covered[0].startTime;
            endTime = covered[covered.length - 1].endTime;
            endIndex = timeSlots.findIndex((candidate) => candidate.col === covered[covered.length - 1].col);
          }
        } else {
          while (endIndex + 1 < timeSlots.length) {
            const nextSlot = timeSlots[endIndex + 1];
            const nextCell = readLessonCell(sheet, dayRow, nextSlot.col, mergeLookup);
            if (nextCell.skip || flat(nextCell.text) !== flat(cell.text)) break;
            endTime = nextSlot.endTime;
            endIndex += 1;
          }
        }

        splitLessons(cell.text).forEach((lessonText, itemIndex) => {
          const entry = createEntry({
            campus,
            classGroup: group,
            day,
            startTime,
            endTime,
            raw: lessonText,
            sourceFile: fileName,
            sheetName,
            row: dayRow,
            col: slot.col,
            itemIndex
          });
          if (entry) entries.push(entry);
        });

        index = endIndex;
      }
      dayRow += 1;
    }
    row = dayRow - 1;
  }

  return { entries, blocks };
}

function parseOnlineCampus({ campus, fileName }, sheet, range, sheetName) {
  const entries = [];
  const blocks = [];

  for (let row = range.s.r; row <= range.e.r; row += 1) {
    const group = flat(rawCell(sheet, row, 0));
    if (!isGroupRow(group)) continue;

    blocks.push({
      campus,
      classGroup: group,
      course: courseForClassGroup(group),
      headerRow: row + 1,
      timeSlots: []
    });

    let detailRow = row + 1;
    while (detailRow <= range.e.r) {
      const firstCell = flat(rawCell(sheet, detailRow, 0));
      if (isGroupRow(firstCell)) break;
      const parsed = parseDayTime(firstCell);
      const lessonText = rawCell(sheet, detailRow, 1);
      if (parsed && flat(lessonText)) {
        splitLessons(lessonText).forEach((line, itemIndex) => {
          const entry = createEntry({
            campus,
            classGroup: group,
            day: parsed.day,
            startTime: parsed.startTime,
            endTime: parsed.endTime,
            raw: line,
            sourceFile: fileName,
            sheetName,
            row: detailRow,
            col: 1,
            itemIndex
          });
          if (entry) entries.push(entry);
        });
      }
      detailRow += 1;
    }
    row = detailRow - 1;
  }

  return { entries, blocks };
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean).map((value) => flat(value)))].sort((a, b) => a.localeCompare(b));
}

function buildMetadata(entries, blocks, sources) {
  return {
    generatedAt: new Date().toISOString(),
    sourceDirectory: DOWNLOADS_DIR,
    sources,
    totalEntries: entries.length,
    totalBlocks: blocks.length,
    campuses: uniqueSorted(entries.map((entry) => entry.campus)),
    courses: uniqueSorted(entries.map((entry) => entry.course)),
    classGroups: uniqueSorted(entries.map((entry) => entry.classGroup)),
    lecturers: uniqueSorted(entries.map((entry) => entry.lecturer)),
    rooms: uniqueSorted(entries.map((entry) => entry.room)),
    days: DAY_NAMES.filter((day) => entries.some((entry) => entry.day === day)),
    timeSlots: uniqueSorted(entries.map((entry) => `${entry.startTime}-${entry.endTime}`)),
    blocks
  };
}

function main() {
  const allEntries = [];
  const allBlocks = [];
  const sources = [];

  for (const source of SOURCE_FILES) {
    const filePath = path.join(DOWNLOADS_DIR, source.fileName);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing timetable workbook: ${filePath}`);
    }
    const workbook = XLSX.readFile(filePath, { cellDates: false, cellNF: false, cellText: true });
    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];
      const range = XLSX.utils.decode_range(sheet["!ref"] || "A1:A1");
      const parsed =
        source.layout === "online"
          ? parseOnlineCampus(source, sheet, range, sheetName)
          : parsePhysicalCampus(source, sheet, range, sheetName);

      allEntries.push(...parsed.entries);
      allBlocks.push(...parsed.blocks);
      sources.push({
        campus: source.campus,
        file: source.fileName,
        sheet: sheetName,
        rows: range.e.r + 1,
        columns: range.e.c + 1,
        entries: parsed.entries.length,
        blocks: parsed.blocks.length,
        layout: source.layout === "online" ? "day-time rows" : "time columns by weekday rows"
      });
    }
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, "timetable.json"), `${JSON.stringify(allEntries, null, 2)}\n`);
  fs.writeFileSync(path.join(DATA_DIR, "timetable-meta.json"), `${JSON.stringify(buildMetadata(allEntries, allBlocks, sources), null, 2)}\n`);
  console.log(`Generated ${allEntries.length} entries from ${allBlocks.length} timetable blocks.`);
}

main();
