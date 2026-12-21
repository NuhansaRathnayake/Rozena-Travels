"use client";

import { useState } from "react";
import { BUSINESS, EXPERIENCES, PHOTOS, img } from "@/lib/data";
import { Magnetic, Photo, Reveal, SectionLabel, SplitWords } from "./ui";

export default function Plan() {
  const [name, setName] = useState("");
  const [when, setWhen] = useState("");
  const [people, setPeople] = useState("2");
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const toggle = (e: string) => setPicked((p) => (p.includes(e) ? p.filter((x) => x !== e) : [...p, e]));

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const text = [
      `Hello Rozena Travels! I'd like to plan a trip to Sri Lanka.`,
      name && `Name: ${name}`,
      when && `Travel dates: ${when}`,
      `Travelers: ${people}`,
      picked.length && `Interested in: ${picked.join(", ")}`,
      note && `Notes: ${note}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const field =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder:text-white/40 outline-none transition focus:border-sun focus:bg-white/10";

  return (
    <section id="plan" className="relative isolate overflow-hidden py-28 md:py-40">
      <Photo src={img(PHOTOS.beachAerial, 1800)} alt="" className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-navy-950/85 backdrop-blur-[2px]" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionLabel>Plan your trip</SectionLabel>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            <SplitWords text="Let's build your Sri Lanka" italic={["Sri", "Lanka"]} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/75">
              Share a few details and your message opens in WhatsApp, ready to send to our team in Kandy.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-10 space-y-5 text-white/85">
              <li>
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-ocean-light">Call or WhatsApp</span>
                <a href={`tel:${BUSINESS.phoneTel}`} className="font-display text-3xl font-semibold hover:text-sun">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-ocean-light">Visit us</span>
                <span className="text-lg">{BUSINESS.address}</span>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form onSubmit={submit} className="space-y-5 rounded-[2rem] border border-white/15 bg-navy-950/60 p-6 backdrop-blur-xl md:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">Your name</span>
                <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">Travelers</span>
                <input className={field} type="number" min={1} max={30} value={people} onChange={(e) => setPeople(e.target.value)} />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">When are you travelling?</span>
              <input className={field} value={when} onChange={(e) => setWhen(e.target.value)} placeholder="e.g. 10–20 March" />
            </label>
            <fieldset>
              <legend className="mb-3 text-xs font-bold uppercase tracking-widest text-white/60">What excites you?</legend>
              <div className="flex flex-wrap gap-2">
                {EXPERIENCES.map((e) => {
                  const on = picked.includes(e);
                  return (
                    <button
                      type="button"
                      key={e}
                      aria-pressed={on}
                      onClick={() => toggle(e)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        on ? "border-sun bg-sun text-navy-950" : "border-white/20 text-white/80 hover:border-white/60"
                      }`}
                    >
                      {e}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-white/60">Anything else?</span>
              <textarea className={`${field} min-h-24 resize-y`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Family trip, honeymoon, airport pickup..." />
            </label>
            <Magnetic>
              <button type="submit" className="rounded-full bg-sun px-9 py-4 font-bold text-navy-950 shadow-xl shadow-sun/30 transition hover:bg-sun-light">
                Send on WhatsApp →
              </button>
            </Magnetic>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
