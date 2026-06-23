# Zetech Timetable Finder

A mobile-first timetable search platform for Zetech University students.

The app helps students search timetable entries by unit, lecturer, room, class group, day, time, and campus without scrolling through long spreadsheet files.

## Features

- Mobile-first timetable search experience
- Lecturer, room, campus, department, and full timetable views
- Pagination for long result sets
- Premium dark UI with responsive navigation
- Normalized timetable data generated from the provided Excel workbooks
- Ready for Vercel deployment using committed JSON timetable data

## Data

The source Excel files are parsed by:

```bash
npm run generate:data
```

That command detects timetable blocks, class groups, campuses, lecturers, rooms, day columns, and time slots, then writes:

- `src/data/timetable.json`
- `src/data/timetable-meta.json`

These generated JSON files are committed so hosted deployments can build without needing local Excel files.

## Development

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

## Production Build

```bash
npm run build
npm run start
```

## Vercel Hosting

Use these settings on Vercel:

- Framework preset: `Next.js`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `.next`

No environment variables are required for the current static timetable data.

## Project Note

This is a student-built timetable helper and not an official Zetech University website. Timetable information may contain errors, so students should confirm final details through the official learning portal.
