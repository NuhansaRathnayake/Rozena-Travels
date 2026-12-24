"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EXPERIENCES, PACKAGES, DESTINATIONS, PHOTOS, img } from "@/lib/data";
import { CountUp, Magnetic, Photo } from "./ui";

const fadeRight =
  "linear-gradient(to right, #000 55%, transparent 100%), linear-gradient(to bottom, #000 70%, transparent 100%)";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rockY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const rockScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.08]);
  const mistX = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  const stats = [
    { n: PACKAGES.length, label: "Signature tours" },
    { n: DESTINATIONS.length, label: "Core destinations" },
    { n: EXPERIENCES.length, label: "Experiences" },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#e9f1f1] via-[#f4f1e8] to-sand py-20 text-navy-900 md:py-0"
    >
      {/* misty hill-country backdrop */}
      <motion.div style={{ x: mistX }} className="pointer-events-none absolute -inset-x-24 inset-y-0 opacity-40">
        <Photo
          src={img(PHOTOS.highlands, 1800)}
          alt=""
          className="h-full w-full bg-none [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/10 to-white/50" />

      <div className="relative mx-auto grid min-h-[760px] max-w-[88rem] items-center lg:grid-cols-[1fr_1.05fr]">
        {/* Sigiriya, fading into the mist */}
        <div className="relative h-[380px] md:h-[520px] lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[58%]">
          <motion.div
            style={{ y: rockY, scale: rockScale, maskImage: fadeRight, WebkitMaskImage: fadeRight, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
            className="absolute inset-0 origin-bottom"
          >
            <Photo src={img(PHOTOS.sigiriya, 1600)} alt="Sigiriya rock fortress rising above the jungle" className="h-full w-full bg-none" />
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="absolute bottom-10 left-6 rounded-full border border-white/60 bg-white/40 px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.25em] text-navy-900 backdrop-blur-md md:left-12 lg:bottom-16"
          >
            Sigiriya · Sri Lanka
          </motion.span>
        </div>

        {/* glass card */}
        <motion.div
          initial={{ opacity: 0, x: 90 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 -mt-24 px-5 md:px-8 lg:col-start-2 lg:mt-0 lg:py-24"
        >
          <div className="rounded-[2.5rem] border border-white/80 bg-white/45 p-8 shadow-[0_30px_80px_-20px_rgba(10,35,82,0.35)] backdrop-blur-2xl md:p-12">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-display text-5xl font-medium leading-none tracking-tight md:text-6xl">About Us</h2>
              <svg viewBox="0 0 260 60" className="mb-2 hidden h-12 flex-1 sm:block" aria-hidden>
                <defs>
                  <linearGradient id="about-trail" x1="0" x2="1">
                    <stop offset="0" stopColor="#0a2352" stopOpacity="0.1" />
                    <stop offset="0.6" stopColor="#139c9c" />
                    <stop offset="1" stopColor="#f7941d" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M2 50 C 70 50, 110 50, 160 38 S 220 14, 238 14"
                  fill="none"
                  stroke="url(#about-trail)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, delay: 0.5, ease: "easeInOut" }}
                />
                <motion.g
                  initial={{ opacity: 0, x: -30, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.7, type: "spring", stiffness: 140, damping: 12 }}
                >
                  <path d="M258 8 232 20l10 3 3 10 13-25Z" fill="#f7941d" />
                </motion.g>
              </svg>
            </div>

            <p className="mt-8 text-[1.05rem] leading-[1.85] text-navy-900/80 md:text-lg">
              At Rozena Travels, we see travel as a journey that goes beyond visiting places. It is about connecting
              with the real character of Sri Lanka. Our local guides and storytellers mix adventure with authentic
              experiences, from tailor-made itineraries to relaxed family day tours, so every trip becomes a
              meaningful encounter.
            </p>

            <dl className="mt-9 grid grid-cols-3 gap-4 border-y border-navy-900/10 py-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-4xl font-medium md:text-5xl">
                    <CountUp to={s.n} />
                  </dd>
                  <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wider text-navy-900/55">{s.label}</p>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Magnetic>
                <a
                  href="#tours"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-ocean via-navy-800 to-navy-950 px-9 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-xl shadow-navy-900/30 transition-shadow hover:shadow-2xl"
                >
                  See our tours
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </a>
              </Magnetic>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-ocean">Based in Kandy</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
