"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

type Props = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label?: string;
};

export default function PaginationControls({ currentPage, totalPages, onPageChange, label = "Timetable results pages" }: Props) {
  const pages = pageWindow(currentPage, totalPages);

  return (
    <nav className="thin-scrollbar flex max-w-full items-center gap-1 overflow-x-auto pb-1" aria-label={label}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="interactive-lift grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white/[0.045] text-white transition hover:border-zetech disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
      >
        <ChevronLeft size={17} />
      </button>

      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          aria-current={pageNumber === currentPage ? "page" : undefined}
          onClick={() => onPageChange(pageNumber)}
          className={clsx(
            "interactive-lift h-10 min-w-10 shrink-0 rounded-full border px-3 text-sm font-bold transition",
            pageNumber === currentPage
              ? "border-zetech bg-zetech text-ink green-glow"
              : "border-line bg-white/[0.045] text-white hover:border-zetech"
          )}
        >
          {pageNumber}
        </button>
      ))}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="interactive-lift grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-white/[0.045] text-white transition hover:border-zetech disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
      >
        <ChevronRight size={17} />
      </button>
    </nav>
  );
}

function pageWindow(currentPage: number, totalPages: number) {
  const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
  return Array.from({ length: Math.min(5, totalPages) }, (_, index) => start + index).filter((page) => page <= totalPages);
}
