"use client";

import { Building2 } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

type Props = {
  campuses: string[];
  selected: string;
  onSelect: (campus: string) => void;
};

export default function CampusSelector({ campuses, selected, onSelect }: Props) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {campuses.map((campus) => {
        const active = campus === selected;
        return (
          <motion.button
            key={campus}
            type="button"
            whileTap={{ scale: 0.98 }}
            whileHover={{ y: -3, scale: 1.01 }}
            onClick={() => onSelect(campus)}
            className={clsx(
              "flex items-center gap-3 rounded-2xl border p-4 text-left transition",
              active ? "border-zetech bg-zetech text-ink green-glow" : "glass-card text-white hover:border-zetech/60"
            )}
          >
            <Building2 size={20} />
            <span className="text-sm font-semibold">{campus}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
