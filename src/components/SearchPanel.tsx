import type { ReactNode } from "react";
import clsx from "clsx";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function SearchPanel({ children, className }: Props) {
  return (
    <section
      className={clsx(
        "glass-card relative isolate overflow-hidden rounded-[28px] p-4 shadow-[0_22px_80px_rgba(0,0,0,0.34)] sm:p-5",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />
      <div className="pointer-events-none absolute -right-16 -top-24 h-44 w-44 rounded-full bg-zetech/10 blur-3xl" />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
