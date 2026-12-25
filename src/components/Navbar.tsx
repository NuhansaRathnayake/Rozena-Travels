"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { BUSINESS } from "@/lib/data";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="/" className="flex items-center gap-3" aria-label="Rozena Travels home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-icon.png" alt="" width={44} height={43} className="h-11 w-auto drop-shadow-lg" />
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${dark ? "text-navy-900" : "text-white"}`}>ROZENA</span>
        <span className="mt-1 flex items-center gap-1.5 text-[0.6rem] font-bold tracking-[0.38em] text-ocean-light">
          <i className="h-0.5 w-3 rounded bg-sun" />
          TRAVELS
          <i className="h-0.5 w-3 rounded bg-sun" />
        </span>
      </span>
    </a>
  );
}

const LINKS = [
  ["About", "/about"],
  ["Tours", "/#tours"],
  ["Destinations", "/#destinations"],
  ["Journey", "/#journey"],
  ["Reviews", "/#reviews"],
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > 500 && y > prev && !open);
  });

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? "bg-navy-950/70 backdrop-blur-xl border-b border-white/10" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Logo />
        <ul className="hidden items-center gap-8 text-sm font-medium text-white/80 lg:flex">
          {LINKS.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="group relative py-1 transition-colors hover:text-white">
                {l}
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-sun transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="/#plan"
            className="hidden rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-navy-950 shadow-lg shadow-sun/30 transition hover:-translate-y-0.5 hover:bg-sun-light sm:block"
          >
            Plan my trip
          </a>
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-white transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        className="overflow-hidden bg-navy-950/95 backdrop-blur-xl lg:hidden"
      >
        <ul className="flex flex-col gap-1 px-5 pb-6">
          {LINKS.map(([l, h]) => (
            <li key={h}>
              <a href={h} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 text-lg font-display">
                {l}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              className="block rounded-full bg-sun py-3 text-center font-bold text-navy-950"
            >
              Chat on WhatsApp
            </a>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  );
}
