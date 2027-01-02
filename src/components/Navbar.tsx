"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { PlanTrigger } from "./PlanModal";
import { BUSINESS } from "@/lib/data";
import LanguageSwitcher from "./LanguageSwitcher";

export function Logo({ dark = false, large = false }: { dark?: boolean; large?: boolean }) {
  return (
    <a href="/" translate="no" className={`notranslate flex items-center ${large ? "gap-3.5" : "gap-3"}`} aria-label="Rozena Travels home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-icon.png" alt="" width={44} height={43} className={`w-auto drop-shadow-lg ${large ? "h-12 sm:h-16" : "h-11"}`} />
      <span className="leading-none">
        <span className={`block font-extrabold tracking-tight ${large ? "text-2xl sm:text-[1.7rem]" : "text-xl"} ${dark ? "text-navy-900" : "text-white"}`}>ROZENA</span>
        <span className={`mt-1 flex items-center gap-1.5 font-bold text-ocean-light ${large ? "text-[0.76rem] tracking-[0.4em] sm:text-[0.82rem]" : "text-[0.72rem] tracking-[0.38em]"}`}>
          <i className="h-0.5 w-3 rounded bg-sun" />
          TRAVELS
          <i className="h-0.5 w-3 rounded bg-sun" />
        </span>
      </span>
    </a>
  );
}

const LINKS = [
  ["Home", "/"],
  ["About", "/about"],
  ["Tours", "/#tours"],
  ["Destinations", "/destinations"],
  ["Activities", "/activities"],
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
      <nav className="flex items-center justify-between px-5 py-4 sm:py-5 md:px-6">
        {/* the logo sits on its own white tab in the corner, clear of the video behind the bar */}
        <div className="-ml-5 -mt-4 self-start rounded-br-[2rem] bg-white py-3 pl-5 pr-6 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.55)] sm:-mt-5 sm:py-4 sm:pr-8 md:-ml-6 md:pl-6">
          <Logo large dark />
        </div>
        <ul className="hidden items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1.5 text-[1.08rem] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl lg:flex">
          {LINKS.map(([l, h]) => (
            <li key={h}>
              <a href={h} className="block rounded-full px-2.5 py-2.5 min-[1150px]:px-3.5 xl:px-5 transition-all duration-300 hover:bg-sun hover:font-semibold hover:text-navy-950 hover:shadow-[0_6px_22px_-4px_rgba(247,148,29,0.7)] focus-visible:bg-sun focus-visible:text-navy-950 focus-visible:outline-none">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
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
          <li className="pt-4" onClick={() => setOpen(false)}>
            <PlanTrigger className="block w-full rounded-full bg-sun py-3 text-center font-bold text-navy-950">Plan my trip</PlanTrigger>
          </li>
          <li className="pt-3">
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              className="block rounded-full border border-white/30 py-3 text-center font-semibold text-white"
            >
              Chat on WhatsApp
            </a>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  );
}
