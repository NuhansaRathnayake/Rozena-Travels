"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CN, DE, ES, FR, GB, IT, NL, PT, RU, SA } from "country-flag-icons/react/3x2";

/**
 * Language switcher. English is the site's own text; every other language is produced by
 * Google Translate. The translate script is only loaded for visitors who pick a language,
 * and their choice is remembered in the `googtrans` cookie that Google's script reads.
 */

export const LANGUAGES = [
  { code: "en", native: "English", name: "English" },
  { code: "ar", native: "العربية", name: "Arabic" },
  { code: "zh-CN", native: "简体中文", name: "Chinese (Simplified)" },
  { code: "nl", native: "Nederlands", name: "Dutch" },
  { code: "fr", native: "Français", name: "French" },
  { code: "de", native: "Deutsch", name: "German" },
  { code: "it", native: "Italiano", name: "Italian" },
  { code: "pt", native: "Português", name: "Portuguese" },
  { code: "ru", native: "Русский", name: "Russian" },
  { code: "es", native: "Español", name: "Spanish" },
] as const;

const FLAGS: Record<string, typeof GB> = { en: GB, ar: SA, "zh-CN": CN, nl: NL, fr: FR, de: DE, it: IT, pt: PT, ru: RU, es: ES };

function Flag({ code, className = "" }: { code: string; className?: string }) {
  const F = FLAGS[code] ?? GB;
  return <F aria-hidden className={`shrink-0 rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.25)] ${className}`} />;
}

const CODES: string[] = LANGUAGES.map((l) => l.code);

function readCookie(): string {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  const code = m ? decodeURIComponent(m[1]) : "en";
  return CODES.includes(code) ? code : "en";
}

function writeCookie(code: string) {
  const host = location.hostname;
  const domains = ["", `; domain=${host}`, `; domain=.${host}`];
  for (const d of domains) {
    document.cookie =
      code === "en"
        ? `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`
        : `googtrans=/en/${code}; path=/; max-age=31536000${d}`;
  }
}

/** Google Translate wraps text nodes, which can upset React when it later updates them. */
function protectReact() {
  const w = window as unknown as { __translateGuard?: boolean };
  if (w.__translateGuard) return;
  w.__translateGuard = true;
  const remove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return remove.call(this, child) as T;
  };
  const insert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insert.call(this, node, ref) as T;
  };
}

function loadTranslate() {
  if (document.getElementById("gt-script")) return;
  protectReact();
  (window as unknown as { googleTranslateElementInit: () => void }).googleTranslateElementInit = () => {
    const g = (window as unknown as { google?: { translate: { TranslateElement: new (o: object, id: string) => void } } }).google;
    if (!g) return;
    new g.translate.TranslateElement(
      { pageLanguage: "en", includedLanguages: CODES.filter((c) => c !== "en").join(","), autoDisplay: false },
      "google_translate_element",
    );
  };
  const s = document.createElement("script");
  s.id = "gt-script";
  s.async = true;
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.head.appendChild(s);
}

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("en");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const c = readCookie();
    setCurrent(c);
    if (c !== "en") loadTranslate();
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const choose = (code: string) => {
    setOpen(false);
    if (code === current) return;
    writeCookie(code);
    location.reload();
  };

  const cur = LANGUAGES.find((l) => l.code === current) ?? LANGUAGES[0];

  return (
    <div ref={box} className="notranslate relative" translate="no">
      <button
        type="button"
        aria-label="Change language"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-12 items-center gap-2.5 rounded-full border border-white/25 bg-white/10 pl-3.5 pr-3.5 text-[1.03rem] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl transition hover:bg-white/20 sm:pl-4 sm:pr-4"
      >
        <Flag code={cur.code} className="h-[1.1rem] w-[1.65rem]" />
        <span className="hidden md:inline">{cur.native}</span>
        <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <path d="m2 4.5 4 4 4-4" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-full z-50 mt-3 max-h-[70vh] w-[min(15rem,80vw)] origin-top-right overflow-y-auto rounded-2xl border border-white/15 bg-navy-950/95 p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {LANGUAGES.map((l) => {
              const active = l.code === current;
              return (
                <li key={l.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => choose(l.code)}
                    lang={l.code}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                      active ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Flag code={l.code} className="h-[1.05rem] w-[1.55rem]" />
                      <span>
                        <span className="block text-[1.03rem] font-semibold leading-tight">{l.native}</span>
                        {l.native !== l.name && <span className="block text-[0.78rem] leading-tight text-white/45">{l.name}</span>}
                      </span>
                    </span>
                    {active && (
                      <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-sun" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="m3 8.5 3.2 3.2L13 4.8" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Google's own widget lives here, out of sight; our menu drives it */}
      <div id="google_translate_element" className="fixed -left-[9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden />
    </div>
  );
}
