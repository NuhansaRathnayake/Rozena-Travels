import { BUSINESS } from "@/lib/data";
import { Logo } from "./Navbar";
import { PlanTrigger } from "./PlanModal";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-white/60">{BUSINESS.tagline}. Tailor-made tours and day trips across Sri Lanka.</p>
        </div>
        <nav className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm text-white/70">
          {[
            ["About", "/about"],
            ["Tours", "/#tours"],
            ["Destinations", "/#destinations"],
            ["Activities", "/#activities"],
            ["Reviews", "/#reviews"],
          ].map(([l, h]) => (
            <a key={h} href={h} className="hover:text-sun">
              {l}
            </a>
          ))}
          <PlanTrigger className="text-left hover:text-sun">Plan my trip</PlanTrigger>
        </nav>
        <address className="text-sm not-italic leading-relaxed text-white/70">
          {BUSINESS.address}
          <br />
          <a href={`tel:${BUSINESS.phoneTel}`} className="font-semibold text-white hover:text-sun">
            {BUSINESS.phoneDisplay}
          </a>
        </address>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-xs text-white/40 md:px-8">
        © {new Date().getFullYear()} Rozena Travels. Photos from Unsplash; video clips from Pixabay and Pexels.
      </p>
    </footer>
  );
}
