"use client";

/** Round "back to top" button: a short eased scroll (instant for people who prefer reduced motion). */
export default function BackToTop() {
  const go = () => {
    const from = window.scrollY;
    if (!from) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return window.scrollTo(0, 0);
    const t0 = performance.now();
    const ms = Math.min(1400, 500 + from / 6);
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, from * (1 - e));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  return (
    <button
      type="button"
      onClick={go}
      aria-label="Back to top"
      className="group grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 transition duration-300 hover:border-sun hover:bg-sun hover:text-navy-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sun"
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" />
      </svg>
    </button>
  );
}
