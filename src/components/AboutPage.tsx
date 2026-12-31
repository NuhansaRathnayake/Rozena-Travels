"use client";

import { useRef } from "react";
import Link from "next/link";
import { PlanTrigger } from "./PlanModal";
import { motion, useScroll, useTransform } from "motion/react";
import { BUSINESS, PHOTOS, img } from "@/lib/data";
import { Magnetic, Photo, Reveal, SectionLabel, SplitWords } from "./ui";

const STRENGTHS = [
  { t: "Local guides and storytellers", d: "People who live here share the hidden stories behind every place, not just the postcard view.", i: "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm-7 17a7 7 0 0 1 14 0" },
  { t: "Tailor-made itineraries", d: "Your dates, pace and interests shape the route. Every itinerary can be customised.", i: "M4 6h16M4 12h10M4 18h6M18 14l2 2-2 2" },
  { t: "Relaxed family day tours", d: "Easy, friendly days out from Kandy for families and groups of every age.", i: "M7 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm10 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM2 20a5 5 0 0 1 10 0m2 0a5 5 0 0 1 8 0" },
  { t: "Airport pickup and drop-off", d: "On request, so your trip starts and ends without any transport worries.", i: "M3 14l18-9-6 15-3-6-9 0Z" },
  { t: "Adventure with authenticity", d: "Safaris, train rides, cooking classes, Kandyan dance and more, led by locals.", i: "M3 20l6-12 4 7 3-4 5 9H3Z" },
  { t: "Trusted by travelers", d: "Verified Tripadvisor reviewers praise our guide for his knowledge, planning, punctuality and friendliness.", i: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <>
      {/* banner */}
      <section ref={heroRef} className="relative isolate flex min-h-[70svh] items-end overflow-hidden">
        <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
          <Photo src="/kandy-temple.jpg" alt="Temple of the Tooth, Kandy" className="h-full w-full" />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/40" />
        <motion.div style={{ y: textY }} className="mx-auto w-full max-w-7xl px-5 pb-20 pt-40 md:px-8 md:pb-28">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            <Link href="/" className="hover:text-sun">Home</Link>
            <span className="text-sun">/</span>
            <span className="text-white">About</span>
          </nav>
          <h1 className="font-display text-5xl font-semibold leading-[1] sm:text-6xl md:text-7xl lg:text-8xl">
            <SplitWords text="About Rozena Travels" delay={0.2} italic={["Rozena"]} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg text-white/80"
          >
            Travel is a journey that goes beyond visiting places. Meet the people behind your Sri Lanka story.
          </motion.p>
        </motion.div>
      </section>

      {/* who we are */}
      <section className="relative bg-sand py-24 text-navy-900 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionLabel>Who we are</SectionLabel>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
              <SplitWords text="Rooted in Kandy, in love with the whole island" italic={["island"]} />
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-[1.8] text-navy-900/75">
              <Reveal>
                <p>
                  At Rozena Travels, we see travel as a journey that goes beyond visiting places. It is about
                  connecting with the real character of Sri Lanka, its people, its stories and its landscapes.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Our team of local guides and storytellers mixes adventure with authentic experiences. From
                  wildlife safaris and scenic train rides to traditional cooking, Kandyan dance and tea plantation
                  visits, we shape each day so it feels personal rather than packaged.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  Whether you want a tailor-made itinerary or a relaxed family day tour, we plan it around you.
                  Airport pickup and drop-off are available on request, so you can arrive and simply enjoy the
                  island.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.1}>
            <div className="relative mx-auto max-w-md">
              <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-navy-900/30">
                <Photo src={img(PHOTOS.stilt, 1000)} alt="Stilt fishermen on Sri Lanka's south coast" className="h-full w-full" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden w-44 overflow-hidden rounded-3xl border-8 border-sand shadow-xl sm:block">
                <Photo src={img(PHOTOS.nineArches, 600)} alt="Nine Arches Bridge, Ella" className="aspect-square w-full" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* vision + mission */}
      <section className="relative overflow-hidden bg-navy-950 py-24 md:py-36">
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-ocean/20 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionLabel>Our purpose</SectionLabel>
          <h2 className="mb-14 max-w-3xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
            <SplitWords text="Where we are heading, and how we get there" italic={["heading"]} />
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                n: "01",
                t: "Our Vision",
                d: "To be the travel partner people trust to experience the real Sri Lanka: its culture, its nature and its warmth, through the eyes of those who call it home.",
              },
              {
                n: "02",
                t: "Our Mission",
                d: "To craft personal, authentic journeys led by local guides and storytellers, from tailor-made itineraries to easy family day tours, so every guest leaves with a meaningful encounter and memories to keep.",
              },
            ].map((c, i) => (
              <motion.article
                key={c.t}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-navy-800/70 to-navy-900/40 p-8 backdrop-blur md:p-12"
              >
                <span className="absolute -right-2 -top-6 font-display text-[9rem] font-semibold leading-none text-white/[0.05] transition-transform duration-700 group-hover:-translate-y-2">
                  {c.n}
                </span>
                <span className="mb-6 block h-1 w-14 rounded bg-gradient-to-r from-sun to-ocean-light" />
                <h3 className="font-display text-3xl font-semibold md:text-4xl">{c.t}</h3>
                <p className="mt-5 text-lg leading-relaxed text-white/75">{c.d}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* strengths */}
      <section className="relative bg-navy-900 py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionLabel>Our strengths</SectionLabel>
          <h2 className="mb-14 max-w-3xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
            <SplitWords text="Why travelers choose Rozena" italic={["choose"]} />
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STRENGTHS.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-8 transition-colors hover:border-sun/50 hover:bg-white/[0.07]"
              >
                <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sun to-sun-light text-navy-950">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={s.i} />
                  </svg>
                </span>
                <h3 className="font-display text-2xl font-semibold">{s.t}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* call to action */}
      <section className="relative isolate overflow-hidden py-24 text-center md:py-32">
        <Photo src={img(PHOTOS.beachAerial, 1800)} alt="" className="absolute inset-0 -z-20 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-navy-950/80" />
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
            <SplitWords text="Ready to see Sri Lanka with us?" italic={["Sri", "Lanka"]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg text-white/75">Tell us your dates and what excites you. We will take it from there.</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <PlanTrigger className="inline-flex items-center gap-2 rounded-full bg-sun px-9 py-4 font-bold text-navy-950 shadow-xl shadow-sun/30 transition hover:bg-sun-light">
                Plan my trip →
              </PlanTrigger>
            </Magnetic>
            <Magnetic>
              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 font-semibold backdrop-blur transition hover:bg-white/10"
              >
                Chat on WhatsApp
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  );
}
