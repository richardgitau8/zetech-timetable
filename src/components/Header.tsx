"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Building2, CalendarDays, Grid2X2, Home, Menu, UserRound, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";

const desktopLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/search", label: "Timetable", icon: CalendarDays },
  { href: "/electrical-engineering", label: "Departments", icon: Grid2X2 }
];

const mobileLinks = [
  ...desktopLinks,
  { href: "/campuses", label: "Campus Timetables", icon: Building2 },
  { href: "/lecturers", label: "Lecturer Finder", icon: UserRound }
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 px-2 pb-2 pt-3 sm:px-4"
    >
      <div className="glass-header mx-auto flex h-16 max-w-7xl items-center overflow-hidden rounded-full">
        <Link
          href="/"
          className="hidden h-full w-[176px] shrink-0 items-center justify-center border-r border-white/10 px-5 transition hover:bg-white/[0.04] lg:flex"
          aria-label="Zetech University home"
        >
          <ZetechLogo compact={false} />
        </Link>

        <Link href="/" className="hidden h-full items-center px-6 text-base font-semibold tracking-tight text-white lg:flex">
          Zetech Timetable Finder
        </Link>

        <div className="flex h-full flex-1 items-center justify-between px-3 lg:px-5">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="interactive-lift grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white transition hover:border-zetech/60 lg:hidden"
          >
            <Menu size={20} />
          </button>

          <Link href="/" className="lg:hidden" aria-label="Zetech University home">
            <ZetechLogo compact />
          </Link>

          <nav className="hidden h-full items-center gap-7 lg:flex">
            {desktopLinks.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "relative inline-flex h-full items-center gap-2 text-sm font-semibold transition",
                    active ? "text-zetech" : "text-muted hover:text-white"
                  )}
                >
                  <Icon size={17} strokeWidth={2.2} />
                  {link.label}
                  <span
                    className={clsx(
                      "absolute bottom-0 left-0 h-0.5 rounded-full bg-zetech transition-all",
                      active ? "w-full" : "w-0"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
            href="/campuses"
              className="interactive-lift inline-flex h-10 items-center gap-2 rounded-full border border-zetech/70 bg-zetech/10 px-4 text-sm font-bold text-zetech transition hover:bg-zetech hover:text-ink hover:shadow-[0_0_28px_rgba(0,200,83,0.2)]"
            >
              <Building2 size={17} />
              My Campus
            </Link>
          </div>

          <div className="h-10 w-10 lg:hidden" aria-hidden="true" />
        </div>
      </div>
    </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-ink/76 p-3 backdrop-blur-xl lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="glass-panel h-auto w-[64vw] min-w-[15rem] max-w-[20.5rem] rounded-[28px] p-3 sm:w-1/2 md:w-[42vw]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex h-14 items-center justify-between rounded-full border border-line bg-white/[0.035] px-3">
                <ZetechLogo compact />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="interactive-lift grid h-10 w-10 place-items-center rounded-full border border-line text-white"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="grid gap-2.5 py-4">
                {mobileLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.025 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={clsx(
                        "interactive-lift flex min-h-11 items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-sm font-semibold",
                        pathname === link.href ? "border-zetech bg-zetech text-ink green-glow" : "border-line bg-white/[0.045] text-white"
                      )}
                    >
                      <Icon size={17} className="shrink-0" />
                      <span className="min-w-0 truncate">{link.label}</span>
                    </Link>
                  </motion.div>
                  );
                })}
              </nav>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function ZetechLogo({ compact }: { compact: boolean }) {
  return (
    <Image
      src="/assets/zetech-logo-header.png"
      alt="Zetech University"
      width={156}
      height={58}
      sizes={compact ? "136px" : "144px"}
      priority
      draggable={false}
      className={clsx(
        "block w-auto object-contain drop-shadow-[0_0_12px_rgba(99,212,113,0.18)]",
        compact ? "h-11 max-w-[136px]" : "h-12 max-w-[144px]"
      )}
    />
  );
}
