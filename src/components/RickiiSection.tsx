"use client";

import { Sparkles, Target, Zap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function RickiiSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="rickii-title" className="relative mx-auto max-w-7xl scroll-mt-32 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="pointer-events-none absolute inset-x-8 top-16 h-72 rounded-full bg-zetech/10 blur-3xl" />
      <div className="pointer-events-none absolute left-10 top-28 h-1.5 w-1.5 rounded-full bg-zetech/70 shadow-[0_0_20px_rgba(0,200,83,0.6)]" />
      <div className="pointer-events-none absolute right-12 bottom-24 h-1.5 w-1.5 rounded-full bg-white/40 shadow-[0_0_18px_rgba(255,255,255,0.18)]" />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="glass-card relative overflow-hidden rounded-3xl p-5 transition hover:border-zetech/30 sm:p-8 lg:p-10"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-zetech/[0.075] blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/[0.028] blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_24px_24px,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:52px_52px] opacity-30" />
        </div>

        <div className="relative max-w-5xl">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.06, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-zetech/30 bg-zetech/10 px-4 py-2 text-sm font-black text-zetech"
          >
            <Sparkles size={16} />
            Creator&apos;s Corner
          </motion.div>

          <motion.h2
            id="rickii-title"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.34 }}
            transition={{ duration: 0.46, delay: 0.12, ease: "easeOut" }}
            className="mt-5 flex max-w-4xl flex-wrap items-center gap-x-4 gap-y-2 text-4xl font-black leading-[0.98] text-white sm:text-5xl lg:text-6xl"
          >
            <span>Built by Rickii</span>
            <motion.span
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { opacity: [0.72, 1, 0.72], scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-grid h-12 w-12 place-items-center rounded-2xl border border-zetech/25 bg-zetech/10 text-zetech shadow-[0_0_28px_rgba(0,200,83,0.16)] sm:h-14 sm:w-14"
            >
              <Zap size={28} fill="currentColor" />
            </motion.span>
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: 0.46, delay: 0.18, ease: "easeOut" }}
            className="mt-6 max-w-4xl text-lg font-semibold leading-8 text-white/76"
          >
            Niaje Wadau, I&apos;m <span className="text-zetech">Rickii</span> &mdash; a Visual Designer and Electrical Engineering student at Zetech University, Ruiru Campus.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.46, delay: 0.24, ease: "easeOut" }}
            className="mt-6 max-w-5xl space-y-4 text-base leading-8 text-white/64"
          >
            <p>
              I built this because scrolling through timetable PDFs and Excel sheets just to find one class is not normal behavior.
              Unaangalia Monday, unapotea kwa Wednesday, then suddenly uko Mangu Campus timetable na wewe uko Ruiru. Stress tupu.
            </p>
            <p>
              This platform is for the student who has five minutes before class and still does not know the room, the lecturer, or whether the lesson is even today.
              Search your class, unit, lecturer, or room &mdash; mambo ina-sort.
            </p>
            <p>Basically, I got tired of timetable hide and seek, so I built something cleaner, faster, and easier for us.</p>
          </motion.div>

          <div className="mt-7 grid max-w-4xl gap-4">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.32 }}
              transition={{ duration: 0.46, delay: 0.3, ease: "easeOut" }}
              className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-5"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-zetech/30 bg-zetech/10 text-zetech">
                  <Target size={22} />
                </span>
                <div>
                  <p className="text-base font-black text-zetech">Small mission</p>
                  <p className="mt-2 text-sm leading-6 text-white/66">
                    Make finding classes as easy as typing <span className="font-black text-white">DEE Y1S1</span> and moving on with life.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.42, delay: 0.34, ease: "easeOut" }}
            className="mt-6 text-sm font-semibold leading-6 text-white/58"
          >
            Need a website? Visit{" "}
            <a
              href="https://www.rickcrafted.com"
              target="_blank"
              rel="noreferrer"
              className="text-zetech underline decoration-zetech/35 underline-offset-4 transition hover:text-white hover:decoration-white/60"
            >
              www.rickcrafted.com
            </a>
            .
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
