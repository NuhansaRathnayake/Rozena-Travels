"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Magnetic, Photo } from "./ui";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.12]);

  return (
    <section id="about" ref={ref} className="relative isolate overflow-hidden bg-navy-950 py-20 text-white md:py-0">
      {/* the whole photo, clear and full-bleed */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute -inset-y-16 inset-x-0 -z-20">
        <Photo
          src="/kandy-temple.jpg"
          alt="Temple of the Tooth in Kandy, with misty hills behind"
          className="h-full w-full bg-none [&_img]:object-[30%_center]"
        />
      </motion.div>

      {/* a little smoke along the right edge */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-l from-navy-950/55 via-navy-950/15 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]">
        <div className="animate-smoke absolute -right-24 top-[8%] h-[70%] w-[75%] rounded-full bg-[radial-gradient(closest-side,rgba(228,236,242,0.5),transparent)] blur-3xl" />
        <div className="animate-smoke-slow absolute -right-10 bottom-[2%] h-[60%] w-[65%] rounded-full bg-[radial-gradient(closest-side,rgba(198,214,226,0.45),transparent)] blur-3xl" />
        <div className="animate-smoke absolute right-[18%] top-[35%] h-[40%] w-[40%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.22),transparent)] blur-2xl [animation-delay:-6s]" />
      </div>

      {/* soft hand-off from the hero above and into the tours section below */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-56 bg-gradient-to-b from-navy-950 via-navy-950/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-48 bg-gradient-to-b from-transparent to-navy-950" />

      <div className="mx-auto grid min-h-[760px] max-w-[88rem] items-center lg:grid-cols-[1fr_1.05fr]">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="absolute bottom-28 left-6 z-10 hidden rounded-full border border-white/70 bg-white/85 px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.25em] text-navy-900 shadow-lg backdrop-blur-md md:left-12 lg:block"
        >
          Temple of the Tooth · Kandy
        </motion.span>

        {/* transparent glass card */}
        <motion.div
          initial={{ opacity: 0, x: 90 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 px-5 pt-72 md:px-8 md:pt-80 lg:col-start-2 lg:py-24 lg:pt-24"
        >
          <div className="rounded-[2.5rem] border border-white/25 bg-navy-950/35 p-8 shadow-[0_30px_80px_-30px_rgba(6,23,51,0.6)] backdrop-blur-[3px] md:p-12">
            <h2 className="font-display text-5xl font-medium leading-none tracking-tight [text-shadow:0_2px_20px_rgba(6,23,51,0.6)] md:text-6xl">
              About Us
            </h2>

            <p className="mt-8 text-[1.05rem] leading-[1.85] text-white [text-shadow:0_1px_16px_rgba(6,23,51,0.9)] md:text-lg">
              At Rozena Travels, we see travel as a journey that goes beyond visiting places. It is about connecting
              with the real character of Sri Lanka. Our local guides and storytellers mix adventure with authentic
              experiences, from tailor-made itineraries to relaxed family day tours, so every trip becomes a
              meaningful encounter.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Magnetic>
                <a
                  href="/about"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-ocean via-navy-800 to-navy-950 px-9 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-xl shadow-navy-950/40 ring-1 ring-white/20 transition-shadow hover:shadow-2xl"
                >
                  Read More
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </a>
              </Magnetic>
              <p className="rounded-full border border-white/70 bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-navy-900 shadow-lg">
                Based in Kandy
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
