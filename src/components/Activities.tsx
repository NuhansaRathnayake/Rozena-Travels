"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PHOTOS, img } from "@/lib/data";
import { PlanTrigger } from "./PlanModal";
import { Reveal } from "./ui";
import * as I from "./ActivityIcons";

/* Text and "where" lines come from the Activities document in the project. */
type Activity = {
  title: string;
  where: string;
  text: string;
  tone: [string, string];
  Icon: (p: { className?: string }) => React.ReactElement;
  /** only where a real photo of the activity is already on the site */
  photo?: string;
  pos?: string;
};

const ACTIVITIES: Activity[] = [
  {
    title: "An Exciting Wildlife Safari",
    where: "Yala · Udawalawe · Minneriya",
    text: "Explore the natural beauty of Sri Lanka and discover its incredible wildlife in their natural habitats. Enjoy exciting jeep safaris through national parks, where you may encounter wild elephants, leopards, crocodiles, deer, monkeys and a variety of colourful bird species. From the famous elephant gatherings of Minneriya to the rich wildlife of Yala and Udawalawe, every safari brings the excitement of discovering nature's wonders.",
    tone: ["#6b3207", "#f7941d"],
    Icon: I.Safari,
    photo: "/destinations/photos/udawalawe.webp",
    pos: "50% 40%",
  },
  {
    title: "Traditional Sri Lankan Cooking",
    where: "A beautiful village setting",
    text: "Discover the authentic flavours of Sri Lanka through a hands-on traditional cooking experience. Learn to prepare delicious local dishes using fresh ingredients, traditional utensils, and authentic cooking methods. Enjoy the pleasure of preparing traditional rice and curry, flavourful spices, and local specialities. Experience the warmth of Sri Lankan hospitality while sharing a delicious meal in a beautiful village setting. A wonderful opportunity to explore the island's food culture and traditions.",
    tone: ["#5b2a12", "#e0873a"],
    Icon: I.Cooking,
  },
  {
    title: "Hidden Attractions by Tuk-Tuk",
    where: "Villages and countryside roads",
    text: "Enjoy an exciting Tuk-Tuk ride through the beautiful streets and traditional villages of Sri Lanka. Discover local lifestyles, explore scenic countryside roads, and visit hidden attractions away from the usual tourist routes. Experience colourful village markets, beautiful landscapes, and the warmth of Sri Lankan culture. Stop along the way to capture memorable photographs and interact with friendly local people. A fun, authentic, and unforgettable way to explore Sri Lanka.",
    tone: ["#7a4a05", "#ffb457"],
    Icon: I.TukTuk,
  },
  {
    title: "The Scenic Train Journey",
    where: "Central highlands · Nine Arch Bridge",
    text: "Experience one of the most unforgettable railway journeys in Sri Lanka, travelling through the breathtaking beauty of the island's central highlands. This scenic train ride takes you across spectacular mountain landscapes, endless green tea plantations, mist-covered hills, waterfalls and charming countryside villages. The cool mountain breeze, fresh air and panoramic views create a peaceful and refreshing atmosphere throughout the journey. The famous Nine Arch Bridge area offers wonderful photo opportunities and memories that will last a lifetime.",
    tone: ["#0b3d2e", "#2fa57a"],
    Icon: I.Train,
    photo: img(PHOTOS.ellaTrain, 900),
    pos: "50% 55%",
  },
  {
    title: "Snorkelling",
    where: "Pigeon Island · Hikkaduwa",
    text: "Dive into the crystal-clear waters of Sri Lanka and discover a fascinating underwater world filled with colourful tropical fish, beautiful coral reefs and amazing marine life. Explore popular snorkelling destinations such as Pigeon Island, Hikkaduwa and other coastal locations. Whether you are a first-time snorkeller or an experienced ocean explorer, this refreshing experience offers a wonderful opportunity to discover the hidden beauty beneath the waves.",
    tone: ["#0a2352", "#139c9c"],
    Icon: I.Snorkel,
  },
  {
    title: "A Scenic Boat Ride",
    where: "Rivers · lakes · lagoons",
    text: "Discover the natural beauty of Sri Lanka with a relaxing boat ride through beautiful rivers, lakes, and lagoons. Enjoy breathtaking views of lush greenery, tropical landscapes, and fascinating wildlife along the waterways. Observe colourful birds, experience peaceful surroundings, and capture beautiful photographs during your journey. Whether you choose a river safari or a tranquil lake excursion, every moment offers a special connection with nature.",
    tone: ["#0f3070", "#3fc4c0"],
    Icon: I.Boat,
  },
  {
    title: "Village Visit by Bullock Cart",
    where: "Paddy fields and lakes",
    text: "Experience the charm of traditional Sri Lankan village life with a relaxing ride on a traditional bullock cart. Travel along peaceful village paths, passing lush green paddy fields, beautiful lakes and traditional village homes. Enjoy the gentle rhythm of the journey while discovering the simplicity and beauty of rural life. Along the way, meet friendly local villagers, observe their daily activities and enjoy a glimpse of authentic Sri Lankan culture and traditions. This memorable experience offers a wonderful opportunity to connect with nature, local people and the island's traditional way of life.",
    tone: ["#4a3a12", "#c9a24b"],
    Icon: I.BullockCart,
  },
  {
    title: "Kandyan Dance Performance",
    where: "An evening in Kandy",
    text: "Experience the vibrant colours, rhythms and traditions of Sri Lanka through an unforgettable Kandyan cultural dance performance in the evening. Enjoy a spectacular display of traditional dancing, energetic drumming and fascinating cultural rituals performed by talented local artists dressed in beautiful traditional costumes. Discover the unique movements of Kandyan dance, along with other traditional dance styles, including the famous fire dance and breathtaking performances by fire dancers and acrobatic artists. This entertaining cultural experience offers a wonderful opportunity to discover Sri Lanka's rich artistic heritage.",
    tone: ["#5a1230", "#f7941d"],
    Icon: I.Drum,
  },
  {
    title: "Hiking Adventures",
    where: "Mountain trails and viewpoints",
    text: "Discover the natural beauty of Sri Lanka on an unforgettable hiking adventure. Explore scenic mountain trails, walk through lush forests, climb breathtaking viewpoints and enjoy spectacular views of green valleys, tea plantations and mist-covered mountains. From peaceful nature walks to challenging mountain hikes, Sri Lanka offers wonderful trails for adventure lovers of all experience levels. Along the way, experience the fresh mountain air, discover hidden natural treasures and capture unforgettable memories surrounded by nature.",
    tone: ["#0b3d2e", "#3aa87a"],
    Icon: I.Hiking,
    photo: "/destinations/photos/ella.webp",
    pos: "50% 70%",
  },
  {
    title: "Whale Watching",
    where: "The Indian Ocean · in season",
    text: "Set out on an exciting ocean adventure and discover the magnificent marine life of Sri Lanka. Whale watching offers a wonderful opportunity to witness some of the world's largest marine mammals in their natural environment. Depending on the season and sea conditions, you may spot magnificent blue whales, sperm whales, dolphins and other fascinating marine creatures. Enjoy the beautiful Indian Ocean, feel the excitement of searching for these gentle giants and create unforgettable memories on this remarkable wildlife experience.",
    tone: ["#061733", "#2a7fb0"],
    Icon: I.Whale,
  },
  {
    title: "Lush Green Tea Plantations",
    where: "Sri Lanka's tea country",
    text: "Discover the beauty and traditions of Sri Lanka's world-famous tea country with a visit to its lush green tea plantations. Wander through rolling hills covered with neatly arranged tea bushes, breathe in the refreshing mountain air and enjoy breathtaking views of the surrounding landscapes. Meet local tea pluckers and learn about their traditional methods of carefully picking fresh tea leaves. You can also visit a tea factory to discover how freshly picked leaves are transformed into the famous Ceylon Tea. Complete your visit by tasting a freshly brewed cup of authentic Sri Lankan tea while enjoying the peaceful beauty of the highlands.",
    tone: ["#0b3d2e", "#7fc97a"],
    Icon: I.TeaCup,
    photo: "/destinations/photos/haputale.webp",
    pos: "50% 62%",
  },
  {
    title: "Traditional Stilt Fishing",
    where: "Koggala · Weligama",
    text: "Discover one of Sri Lanka's most fascinating traditional fishing practices along the beautiful southern coastline. Stilt fishing is a unique local tradition in which fishermen balance themselves on wooden poles fixed in shallow waters, patiently waiting to catch small fish. Visit coastal villages around Koggala and Weligama to witness this remarkable technique and learn about its cultural significance. Enjoy the beautiful ocean scenery, capture wonderful photographs and experience a special part of Sri Lanka's traditional coastal lifestyle.",
    tone: ["#0a2352", "#f7941d"],
    Icon: I.StiltFisher,
    photo: img(PHOTOS.stilt, 900),
    pos: "50% 50%",
  },
];

const N = ACTIVITIES.length;
const pad = (n: number) => String(n).padStart(2, "0");

const Arrow = ({ dir }: { dir: 1 | -1 }) => (
  <svg viewBox="0 0 24 24" className={`h-5 w-5 ${dir < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Activities() {
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ x: 0, left: 0, moved: 0 });
  const raf = useRef(0);

  const centreOf = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2;
  /** where the card in focus sits: the middle of the screen on phones, the first slot on wider screens */
  const focusX = () => {
    const t = track.current;
    const c0 = cards.current[0];
    return t && c0 ? parseFloat(getComputedStyle(t).paddingLeft) + c0.offsetWidth / 2 : 0;
  };

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const mid = t.scrollLeft + focusX();
    let best = 0;
    let dist = Infinity;
    cards.current.forEach((c, i) => {
      if (!c) return;
      const d = Math.abs(centreOf(c) - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  const go = useCallback((i: number, smooth = true) => {
    const t = track.current;
    const c = cards.current[Math.max(0, Math.min(N - 1, i))];
    if (!t || !c) return;
    t.scrollTo({ left: centreOf(c) - focusX(), behavior: smooth ? "smooth" : "auto" });
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /* mouse drag; touch and trackpads already scroll natively */
  const onMouseDown = (e: React.MouseEvent) => {
    const t = track.current;
    if (!t || e.button !== 0) return;
    drag.current = { x: e.clientX, left: t.scrollLeft, moved: 0 };
    const move = (ev: MouseEvent) => {
      const dx = ev.clientX - drag.current.x;
      drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
      if (drag.current.moved > 5) {
        setDragging(true);
        t.scrollLeft = drag.current.left - dx;
      }
    };
    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      if (drag.current.moved > 5) {
        setDragging(false);
        requestAnimationFrame(() => {
          const mid = t.scrollLeft + focusX();
          let best = 0;
          let dist = Infinity;
          cards.current.forEach((c, i) => {
            if (c && Math.abs(centreOf(c) - mid) < dist) {
              dist = Math.abs(centreOf(c) - mid);
              best = i;
            }
          });
          go(best);
        });
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  };

  const a = ACTIVITIES[active];

  return (
    <section id="activities" className="relative overflow-hidden bg-sand pb-24 pt-6 text-navy-900 md:pb-32">
      {/* soft colour wash that follows the card in focus */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[8%] h-[70%] opacity-[0.18] transition-[background] duration-700"
        style={{
          background: `radial-gradient(60% 70% at 50% 40%, ${a.tone[1]}, transparent 70%)`,
          maskImage: "linear-gradient(to bottom, transparent, #000 30%, #000 65%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 30%, #000 65%, transparent)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal y={24}>
          <div className="flex items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="font-display text-5xl font-semibold leading-none text-navy-950 md:text-6xl">
                {pad(active + 1)}
                <span className="ml-2 text-2xl text-navy-900/30 md:text-3xl">/ {pad(N)}</span>
              </p>
              <p className="mt-3 truncate text-xs font-bold uppercase tracking-[0.22em] text-ocean md:text-sm" aria-live="polite">
                {a.title}
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              {([-1, 1] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d < 0 ? "Previous activity" : "Next activity"}
                  disabled={d < 0 ? active === 0 : active === N - 1}
                  onClick={() => go(active + d)}
                  className="grid h-12 w-12 place-items-center rounded-full border border-navy-900/20 bg-white text-navy-950 shadow-sm transition hover:-translate-y-0.5 hover:border-sun hover:bg-sun disabled:pointer-events-none disabled:opacity-35"
                >
                  <Arrow dir={d} />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 h-1 overflow-hidden rounded-full bg-navy-900/10" aria-hidden>
            <div className="h-full rounded-full bg-gradient-to-r from-ocean to-sun transition-[width] duration-500" style={{ width: `${((active + 1) / N) * 100}%` }} />
          </div>
        </Reveal>
      </div>

      {/* the carousel */}
      <div
        ref={track}
        role="region"
        aria-roledescription="carousel"
        aria-label="Activities"
        tabIndex={0}
        onKeyDown={onKey}
        onMouseDown={onMouseDown}
        onScroll={() => {
          cancelAnimationFrame(raf.current);
          raf.current = requestAnimationFrame(update);
        }}
        data-lenis-prevent-wheel
        className={`relative mt-8 flex items-start gap-5 overflow-x-auto pb-10 pt-4 outline-none [--cw:min(80vw,360px)] [--pl:calc(50%_-_var(--cw)/2)] [scroll-padding-inline-start:var(--pl)] [scrollbar-width:none] pl-[var(--pl)] pr-[calc(50%_-_var(--cw)/2)] md:gap-7 md:[--pl:max(2rem,calc((100%_-_80rem)/2_+_2rem))] md:pr-[calc(100%_-_var(--pl)_-_var(--cw))] [&::-webkit-scrollbar]:hidden ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory scroll-smooth"
        }`}
      >
        {ACTIVITIES.map((x, i) => {
          const on = i === active;
          const isOpen = open === i;
          return (
            <article
              key={x.title}
              ref={(el) => {
                cards.current[i] = el;
              }}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${N}`}
              onClick={() => !on && drag.current.moved <= 5 && go(i)}
              className={`w-[var(--cw)] shrink-0 snap-center origin-top transition duration-500 md:snap-start [filter:drop-shadow(0_26px_34px_rgba(6,23,51,0.16))] ${
                on ? "scale-100 opacity-100" : "scale-[0.94] opacity-70"
              }`}
            >
              {/* arch window */}
              <div className="relative h-[310px] overflow-hidden rounded-t-[999px]" style={{ background: `linear-gradient(160deg, ${x.tone[0]}, ${x.tone[1]})` }}>
                <div className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" aria-hidden />
                <div className="absolute left-1/2 top-[58%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20" aria-hidden />
                <div className="absolute left-1/2 top-[58%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" aria-hidden />
                {x.photo && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={x.photo}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                      style={{ objectPosition: x.pos }}
                      onError={(e) => (e.currentTarget.style.opacity = "0")}
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${x.tone[0]}b3 0%, transparent 34%), linear-gradient(to top, ${x.tone[0]}f2 0%, ${x.tone[0]}55 42%, transparent 75%)` }} aria-hidden />
                  </>
                )}
                <span className="absolute left-1/2 top-7 -translate-x-1/2 text-[0.65rem] font-bold uppercase tracking-[0.32em] text-white/80">No. {pad(i + 1)}</span>
                {x.photo ? (
                  <span className="absolute bottom-5 left-1/2 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/45 backdrop-blur-md">
                    <x.Icon className="h-9 w-9" />
                  </span>
                ) : (
                  <x.Icon className={`absolute left-1/2 top-[58%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 text-white/90 ${on ? "motion-safe:animate-[act-bob_6s_ease-in-out_infinite]" : ""}`} />
                )}
              </div>

              {/* body */}
              <div className="rounded-b-[1.75rem] bg-white px-6 pb-6 pt-6">
                <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-navy-950">{x.title}</h3>
                <p className="mt-3 flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ocean">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                    <circle cx="12" cy="9.5" r="2.5" />
                  </svg>
                  {x.where}
                </p>
                <p className={`mt-4 text-[0.95rem] leading-relaxed text-navy-900/75 ${isOpen ? "" : "line-clamp-4"}`}>{x.text}</p>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  tabIndex={on ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (drag.current.moved > 5) return;
                    setOpen(isOpen ? null : i);
                  }}
                  className="mt-3 text-sm font-bold text-sun transition hover:text-navy-950"
                >
                  {isOpen ? "Show less" : "Read more"}
                </button>
                <div className="mt-5 h-1 rounded-full" style={{ background: `linear-gradient(90deg, ${x.tone[0]}, ${x.tone[1]})` }} aria-hidden />
              </div>
            </article>
          );
        })}
      </div>

      <Reveal y={24}>
        <div className="mx-auto max-w-2xl px-5 text-center">
          <p className="text-lg leading-relaxed text-navy-900/75">
            At <span className="font-bold text-navy-950">ROZENA TRAVELS</span>, we invite you to explore the island, experience its unique charm and create unforgettable memories along the way.
          </p>
          <PlanTrigger className="mt-7 inline-flex items-center gap-2 rounded-full bg-sun px-8 py-4 font-bold text-navy-950 shadow-xl shadow-sun/30 transition hover:-translate-y-0.5 hover:bg-sun-light">
            Plan my trip <span aria-hidden>→</span>
          </PlanTrigger>
        </div>
      </Reveal>
    </section>
  );
}
