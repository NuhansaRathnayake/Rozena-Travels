"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { BUSINESS } from "@/lib/data";
import { SOCIAL_PATHS } from "@/lib/social-icons";

const HREF = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent("Hello Rozena Travels, I would like to plan a trip to Sri Lanka.")}`;

/** Floating WhatsApp button on every public page: one tap opens a chat with Rozena Travels. */
export default function WhatsAppFloat() {
  const path = usePathname();
  if (path?.startsWith("/admin")) return null;
  return (
    <motion.a
      href={HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rozena Travels on WhatsApp"
      initial={{ opacity: 0, scale: 0.5, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }}
      className="group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_16px_34px_-10px_rgba(6,23,51,0.55)] outline-none transition-transform duration-300 hover:scale-105 focus-visible:ring-4 focus-visible:ring-white/70 md:bottom-7 md:right-7 md:h-16 md:w-16"
    >
      {/* a slow ripple that draws the eye without shouting */}
      <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-[#25D366]/55 motion-safe:animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current md:h-8 md:w-8" aria-hidden>
        <path d={SOCIAL_PATHS.whatsapp} />
      </svg>
      {/* label that slides out on hover or keyboard focus */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-navy-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
      >
        Chat with us
      </span>
    </motion.a>
  );
}
