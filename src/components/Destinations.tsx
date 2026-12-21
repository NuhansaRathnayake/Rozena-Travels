"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { DESTINATIONS, img } from "@/lib/data";
import { Photo, SectionLabel, SplitWords } from "./ui";

export default function Destinations() {
  const [open, setOpen] = useState(0);
  return (
    <section id="destinations" className="relative overflow-hidden bg-sand py-28 text-navy-900 md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionLabel>Destinations</SectionLabel>
        <h2 className="mb-14 max-w-3xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
          <SplitWords text="Five places that stay with you" italic={["stay"]} />
        </h2>

        <div className="flex h-[640px] flex-col gap-3 md:h-[560px] md:flex-row">
          {DESTINATIONS.map((d, i) => {
            const active = open === i;
            return (
              <motion.button
                key={d.name}
                layout
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                animate={{ flexGrow: active ? 4.5 : 1 }}
                transition={{ type: "spring", stiffness: 160, damping: 24 }}
                className="relative min-h-0 min-w-0 flex-1 basis-0 overflow-hidden rounded-[1.75rem] text-left text-white"
                aria-expanded={active}
              >
                <Photo src={img(d.photo, 1200)} alt={d.name} className="absolute inset-0" />
                <div className={`absolute inset-0 transition-colors duration-500 ${active ? "bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" : "bg-navy-950/45"}`} />
                <span className="absolute left-5 top-5 font-display text-4xl font-semibold text-white/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className={`font-display font-semibold leading-tight transition-all duration-500 ${active ? "text-3xl md:text-4xl" : "text-xl md:rotate-0 md:text-xl"}`}>
                    {d.name}
                  </h3>
                  <motion.p
                    initial={false}
                    animate={{ opacity: active ? 1 : 0, height: active ? "auto" : 0 }}
                    className="max-w-sm overflow-hidden pt-2 text-white/85"
                  >
                    {d.line}
                  </motion.p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
