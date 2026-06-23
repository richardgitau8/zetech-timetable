export type TimetableEntry = {
  id: string;
  campus: string;
  course: string;
  classGroup: string;
  unitCode?: string;
  unitName: string;
  lecturer?: string;
  room?: string;
  day: string;
  startTime: string;
  endTime: string;
  rawText?: string;
  source?: {
    file: string;
    sheet: string;
    row: number;
    column: number;
  };
};

export type TimetableMeta = {
  generatedAt: string;
  sourceDirectory: string;
  totalEntries: number;
  totalBlocks: number;
  campuses: string[];
  courses: string[];
  classGroups: string[];
  lecturers: string[];
  rooms: string[];
  days: string[];
  timeSlots: string[];
  sources: Array<{
    campus: string;
    file: string;
    sheet: string;
    rows: number;
    columns: number;
    entries: number;
    blocks: number;
    layout: string;
  }>;
  blocks: Array<{
    campus: string;
    classGroup: string;
    course: string;
    headerRow: number;
    timeSlots: string[];
  }>;
};

export type SearchFilters = {
  query?: string;
  campus?: string;
  course?: string;
  classGroup?: string;
  day?: string;
  timeRange?: string;
  lecturer?: string;
  room?: string;
  unit?: string;
  limit?: number;
};
