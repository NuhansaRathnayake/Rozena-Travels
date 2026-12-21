"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EXPERIENCES, PACKAGES, DESTINATIONS, PHOTOS, img } from "@/lib/data";
import { CountUp, Photo, Reveal, SectionLabel, SplitWords } from "./ui";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 120]);
  const rot = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  const stats = [
    { n: PACKAGES.length, label: "Signature tours" },
    { n: DESTINATIONS.length, label: "Core destinations" },
    { n: EXPERIENCES.length, label: "Experiences on offer" },
  ];

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-sand py-28 text-navy-900 md:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <SectionLabel>About Rozena</SectionLabel>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            <SplitWords text="Travel is a journey that goes beyond visiting places." italic={["journey"]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy-900/75">
              We connect travelers with the real character of the island. Local guides and storytellers mix
              adventure with authentic experiences, from tailor-made itineraries to relaxed family day tours.
              Airport pickup and drop-off are arranged on request.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-ocean">
              Based in Kandy, in the heart of Sri Lanka
            </p>
          </Reveal>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-navy-900/15 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-5xl font-semibold text-navy-900 md:text-6xl">
                  <CountUp to={s.n} />
                </dd>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy-900/60">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-lg md:h-[640px]">
          <motion.div style={{ y: y1, rotate: rot }} className="absolute left-0 top-0 h-[78%] w-[68%] overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/30">
            <Photo src={img(PHOTOS.templeTooth, 900)} alt="Temple of the Tooth, Kandy" className="h-full w-full" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 h-[58%] w-[56%] overflow-hidden rounded-[2rem] border-8 border-sand shadow-2xl shadow-navy-900/30">
            <Photo src={img(PHOTOS.stilt, 800)} alt="Stilt fishermen on the south coast" className="h-full w-full" />
          </motion.div>
          <motion.div
            initial={{ scale: 0, rotate: -40 }}
            whileInView={{ scale: 1, rotate: -12 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.4 }}
            className="absolute right-2 top-6 grid h-28 w-28 place-items-center rounded-full bg-sun text-center text-xs font-extrabold uppercase leading-tight tracking-wider text-navy-950 shadow-xl"
          >
            Local
            <br />
            guides &amp;
            <br />
            storytellers
          </motion.div>
        </div>
      </div>
    </section>
  );
}
