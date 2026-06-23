"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

type Props = {
  options: string[];
  selected?: string;
  onSelect: (value: string) => void;
  label?: string;
};

export default function FilterChips({ options, selected = "All", onSelect, label }: Props) {
  return (
    <div className="min-w-0">
      {label ? <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">{label}</p> : null}
      <div className="thin-scrollbar flex max-w-full gap-2 overflow-x-auto pb-1">
        {["All", ...options].map((option) => {
          const active = option === selected;
          return (
            <motion.button
              key={option}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(option)}
              className={clsx(
                "interactive-lift shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition",
                active
                  ? "border-zetech bg-zetech text-ink green-glow"
                  : "border-line bg-white/[0.045] text-muted hover:border-zetech/50 hover:text-white"
              )}
            >
              {option}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
