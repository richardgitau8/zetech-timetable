import Link from "next/link";
import Image from "next/image";
import { Linkedin, MessageCircle, Youtube } from "lucide-react";

const links = [
  ["Home", "/"],
  ["Timetable", "/search"],
  ["Departments", "/electrical-engineering"],
  ["Campuses", "/campuses"],
  ["Rooms", "/rooms"],
  ["Lecturers", "/lecturers"]
];

const socials = [
  {
    label: "WhatsApp",
    href: "https://wa.me/254748855214",
    icon: MessageCircle
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: Youtube
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: Linkedin
  }
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="px-4 pb-8 pt-10 sm:px-6 lg:px-8">
      <div className="glass-card mx-auto grid max-w-7xl gap-8 rounded-3xl p-6 md:grid-cols-[1.15fr_1fr_0.85fr] md:items-start lg:p-8">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <Image src="/assets/zetech-logo-header.png" alt="Zetech University" width={156} height={58} sizes="120px" className="h-11 w-auto" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-white">Zetech Timetable Finder</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            A student-built timetable helper for finding classes, rooms, lecturers, and weekly schedules faster.
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">Quick links</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-full py-1 transition hover:text-zetech">
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">Connect</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zetech/25 bg-zetech/10 text-zetech transition hover:border-zetech/60 hover:bg-zetech hover:text-ink"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/42">Disclaimer</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            This student project is not an official Zetech website and may contain errors. Confirm timetable details through the official learning portal.
          </p>
        </div>

        <div className="border-t border-line pt-5 text-xs text-white/42 md:col-span-3">
          &copy; {year} Zetech Timetable Finder. Student project.
        </div>
      </div>
    </footer>
  );
}
