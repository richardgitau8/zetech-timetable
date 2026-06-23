"use client";

import { motion } from "framer-motion";
import { GraduationCap, Palette, Sparkles, UsersRound } from "lucide-react";

const cards = [
  { label: "Visual Designer", icon: Palette },
  { label: "Electrical Engineering Student", icon: GraduationCap },
  { label: "Built for Zetech students", icon: UsersRound }
];

export default function CreatorSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-8 top-16 h-48 rounded-full bg-zetech/10 blur-3xl" />
      <div className="relative glass-card grid gap-8 rounded-3xl p-5 sm:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zetech/25 bg-zetech/10 px-3 py-1.5 text-sm font-bold text-zetech">
            <Sparkles size={15} />
            Created for students
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Built by Rickii</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Hey, I&rsquo;m Rickii &mdash; a Visual Designer and Diploma in Electrical Engineering student at
            Zetech University, Ruiru Campus. I built this to save students from the pain of scrolling through endless
            timetable sheets just to find one class &#128517;.
          </p>
          <p className="mt-5 text-sm font-semibold text-muted">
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
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.01 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.05 }}
                className="glass-card rounded-2xl p-4 hover:border-zetech/35"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-zetech/12 text-zetech">
                  <Icon size={23} />
                </span>
                <p className="mt-4 text-sm font-semibold text-white">{card.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
