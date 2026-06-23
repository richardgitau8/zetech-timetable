"use client";

import { FormEvent } from "react";
import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  compact?: boolean;
};

export default function SearchBar({ value, onChange, onSubmit, placeholder, compact }: Props) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.();
  }

  return (
    <form onSubmit={handleSubmit} className="group relative w-full">
      <Search className="pointer-events-none absolute left-5 top-1/2 z-10 -translate-y-1/2 text-white/55 transition group-focus-within:text-zetech" size={21} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder ?? "Search unit, lecturer, room, class, campus, or day..."}
        className={`w-full rounded-2xl border border-line bg-white/[0.045] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] outline-none backdrop-blur-xl transition placeholder:text-muted focus:border-zetech focus:bg-white/[0.065] focus:shadow-[0_0_0_4px_rgba(0,200,83,0.08),0_18px_46px_rgba(0,0,0,0.34)] ${
          compact ? "h-12 px-14 text-sm" : "h-14 px-14 text-base sm:h-16"
        }`}
      />
    </form>
  );
}
