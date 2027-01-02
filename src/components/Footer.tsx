import { BUSINESS, CATEGORIES, SOCIALS } from "@/lib/data";
import { SOCIAL_PATHS } from "@/lib/social-icons";
import BackToTop from "./BackToTop";
import { Logo } from "./Navbar";
import { PlanTrigger } from "./PlanModal";
import { Reveal } from "./ui";

const EXPLORE = [
  ["Home", "/"],
  ["About", "/about"],
  ["Tours", "/#tours"],
  ["Destinations", "/destinations"],
  ["Activities", "/activities"],
  ["Reviews", "/#reviews"],
] as const;

const MAP = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address)}`;
const WA = `https://wa.me/${BUSINESS.whatsapp}`;

const heading = "text-[0.7rem] font-bold uppercase tracking-[0.24em] text-ocean-light";
const link = "group/link inline-block py-1 text-[0.95rem] text-white/65 transition-colors duration-300 hover:text-white focus-visible:text-white";
const rule = "absolute -bottom-0.5 left-0 h-px w-0 bg-sun transition-all duration-300 group-hover/link:w-full group-focus-visible/link:w-full";

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

/** Shared footer: a call to action with "Plan my trip", a dotted route from Kandy, link columns, contact details and a faded wordmark. */
export default function Footer() {
  return (
    <footer className="relative bg-navy-950 text-white">
      {/* a soft curve that sits over the bottom of whatever section comes before the footer */}
      <svg aria-hidden viewBox="0 0 1440 64" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-9 w-full -translate-y-[calc(100%-1px)] text-navy-950 md:h-16">
        <path fill="currentColor" d="M0 64V30C240 0 480 0 720 22S1200 56 1440 18V64Z" />
      </svg>

      <div className="relative overflow-hidden">
        {/* soft colour glows */}
        <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[26rem] w-[26rem] rounded-full bg-ocean/20 blur-[110px]" />
        <div aria-hidden className="pointer-events-none absolute -right-32 top-72 h-[22rem] w-[22rem] rounded-full bg-sun/15 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-20">
          {/* call to action */}
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
            <Reveal>
              <p className="flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.28em] text-sun">
                <span className="h-px w-10 bg-sun" />
                Plan your trip
              </p>
              <h2 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
                Your Sri Lanka story <em className="font-medium text-sun">starts here</em>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">Tell us when you land and what you love. We&apos;ll shape the route, the pace and the stops around you.</p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <PlanTrigger className="group inline-flex items-center gap-4 rounded-full bg-sun py-2 pl-8 pr-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy-950 shadow-[0_24px_48px_-20px_rgba(247,148,29,0.7)] transition-colors duration-300 hover:bg-sun-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  Plan my trip
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-950 text-sun transition-transform duration-300 group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </PlanTrigger>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white transition duration-300 hover:border-sun hover:text-sun focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun">
                  Chat on WhatsApp
                </a>
                <a href={`tel:${BUSINESS.phoneTel}`} className="text-sm text-white/60 transition-colors hover:text-white">
                  or call <span className="font-semibold text-white">{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* a dotted route, the same line that links the page sections, starting from Kandy */}
          <div aria-hidden className="mt-14 flex items-center gap-4 md:mt-20">
            <span className="flex shrink-0 items-center gap-3">
              <span className="grid h-4 w-4 place-items-center rounded-full border border-sun">
                <span className="h-1.5 w-1.5 rounded-full bg-sun" />
              </span>
              <span className="hidden text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/55 sm:block">
                Kandy <span className="text-white/35">· 7.29° N 80.63° E</span>
              </span>
            </span>
            <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className="h-6 min-w-0 flex-1">
              <path d="M0 12C140 0 260 24 400 12S660 0 800 12 940 20 1000 12" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 10" vectorEffect="non-scaling-stroke" className="ft-route" />
            </svg>
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-sun" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
              <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />
            </svg>
          </div>

          {/* links and contact */}
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:mt-16 md:gap-x-10 lg:grid-cols-12 lg:gap-x-8">
            <Reveal className="col-span-2 md:col-span-1 lg:col-span-4">
              <Logo large />
              <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-white/60">
                {BUSINESS.tagline}. Tailor-made tours and day trips across Sri Lanka, led by local guides from Kandy.
              </p>
              <ul aria-label="Social media" className="mt-7 flex gap-3">
                {SOCIALS.map((s) => {
                  const cls = "grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-white transition duration-300";
                  const icon = (
                    <svg viewBox="0 0 24 24" className="h-[1.15rem] w-[1.15rem] fill-current" aria-hidden>
                      <path d={SOCIAL_PATHS[s.id]} />
                    </svg>
                  );
                  return (
                    <li key={s.id}>
                      {s.url ? (
                        <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Rozena Travels on ${s.label}`} title={s.label} className={`${cls} hover:-translate-y-0.5 hover:border-sun hover:bg-sun hover:text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sun`}>
                          {icon}
                        </a>
                      ) : (
                        <span role="img" aria-label={s.label} title={s.label} className={cls}>
                          {icon}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-2">
              <nav aria-label="Explore">
                <h3 className={heading}>Explore</h3>
                <ul className="mt-5 grid gap-1.5">
                  {EXPLORE.map(([l, h]) => (
                    <li key={h}>
                      <a href={h} className={link}>
                        <span className="relative">
                          {l}
                          <span className={rule} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-3">
              <nav aria-label="Travel styles">
                <h3 className={heading}>Travel styles</h3>
                <ul className="mt-5 grid gap-1.5">
                  {CATEGORIES.map((c) => (
                    <li key={c.id}>
                      <a href={`/destinations#${c.id}`} className={link}>
                        <span className="relative">
                          {c.title}
                          <span className={rule} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>

            <Reveal delay={0.15} className="col-span-2 md:col-span-1 lg:col-span-3">
              <h3 className={heading}>Visit &amp; contact</h3>
              <address className="mt-5 text-[0.95rem] not-italic leading-relaxed text-white/65">
                {BUSINESS.address}
                <br />
                <a href={MAP} target="_blank" rel="noopener noreferrer" className="group/link mt-2 inline-flex items-center gap-2 text-sun transition-colors hover:text-sun-light">
                  Get directions
                  <span className="transition-transform duration-300 group-hover/link:translate-x-1">
                    <Arrow />
                  </span>
                </a>
              </address>
              <dl className="mt-6 grid gap-4 text-[0.95rem]">
                <div>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/40">Call</dt>
                  <dd className="mt-1">
                    <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold text-white transition-colors hover:text-sun">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/40">WhatsApp</dt>
                  <dd className="mt-1">
                    <a href={WA} target="_blank" rel="noopener noreferrer" className="font-semibold text-white transition-colors hover:text-sun">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/40">Email</dt>
                  <dd className="mt-1 break-words">
                    <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-white transition-colors hover:text-sun">
                      {BUSINESS.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* bottom bar */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/10 py-6 text-xs text-white/45">
            <p>© {new Date().getFullYear()} Rozena Travels. All rights reserved.</p>
            <BackToTop />
          </div>
        </div>

        {/* large faded wordmark, cropped at the bottom edge */}
        <div aria-hidden translate="no" className="notranslate pointer-events-none select-none overflow-hidden text-center">
          <span className="block translate-y-[16%] bg-gradient-to-b from-white/[0.13] to-transparent bg-clip-text font-display text-[21vw] font-semibold leading-[0.82] tracking-tight text-transparent">ROZENA</span>
        </div>
      </div>
    </footer>
  );
}
