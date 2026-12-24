"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Illustrated Sri Lanka scene that sits beside the "About Us" heading:
 * a stupa (Kandy side), Sigiriya, palms, a rising sun, drifting clouds and a
 * paper plane that flies the route and leaves a teal-to-orange trail.
 */
export default function AboutEmblem() {
  const still = useReducedMotion();
  const ARC = "M 40 50 C 92 -8, 204 -6, 292 26";
  const CYCLE = "9s";

  return (
    <motion.svg
      viewBox="0 0 320 100"
      className="mb-1 hidden h-[5.5rem] flex-1 overflow-visible sm:block"
      role="img"
      aria-label="Illustration of the Sri Lankan landscape with a plane flying from Kandy to the coast"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <defs>
        <linearGradient id="em-trail" x1="0" x2="1">
          <stop offset="0" stopColor="#139c9c" stopOpacity="0.15" />
          <stop offset="0.55" stopColor="#139c9c" />
          <stop offset="1" stopColor="#f7941d" />
        </linearGradient>
        <radialGradient id="em-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd08a" />
          <stop offset="1" stopColor="#f7941d" />
        </radialGradient>
        <linearGradient id="em-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#139c9c" stopOpacity="0" />
          <stop offset="1" stopColor="#f7941d" stopOpacity="0.16" />
        </linearGradient>
        <clipPath id="em-clip">
          <rect x="0" y="0" width="320" height="100" rx="18" />
        </clipPath>
      </defs>

      {/* soft dawn glow behind everything */}
      <rect x="0" y="0" width="320" height="100" rx="18" fill="url(#em-sky)" />
      <rect x="0.5" y="0.5" width="319" height="99" rx="17.5" fill="none" stroke="#0a2352" strokeOpacity="0.1" />

      {/* sun with slowly turning rays */}
      <g transform="translate(236 60)">
        <g>
          {!still && (
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite" />
          )}
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="-19"
              x2="0"
              y2={i % 2 ? -25 : -29}
              stroke="#f7941d"
              strokeWidth="1.6"
              strokeLinecap="round"
              transform={`rotate(${(i * 360) / 14})`}
              opacity="0.7"
            />
          ))}
        </g>
        <circle r="14" fill="url(#em-sun)" />
      </g>

      {/* drifting clouds */}
      {[
        { x: 96, y: 20, s: 1 },
        { x: 176, y: 34, s: 0.7 },
      ].map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y}) scale(${c.s})`} fill="#fff" opacity="0.95">
          <g>
            {!still && (
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0 0; 22 0; 0 0"
                dur={`${16 + i * 5}s`}
                repeatCount="indefinite"
              />
            )}
            <ellipse cx="0" cy="0" rx="13" ry="5" />
            <ellipse cx="-6" cy="-4" rx="7" ry="5" />
            <ellipse cx="5" cy="-5" rx="8" ry="6" />
          </g>
        </g>
      ))}

      {/* far hills */}
      <path clipPath="url(#em-clip)" d="M0 100 L0 70 C40 54 70 66 110 60 S190 46 230 62 S292 56 320 64 L320 100Z" fill="#139c9c" opacity="0.22" />

      {/* stupa (dagoba) */}
      <g fill="#0a2352" opacity="0.92">
        <path d="M24 76 A16 15 0 0 1 56 76Z" />
        <rect x="21" y="74" width="38" height="3.5" rx="1" />
        <rect x="25" y="77.5" width="30" height="3" rx="1" />
        <rect x="39" y="52" width="2" height="12" rx="1" />
        <path d="M36 57 h8 M37.5 53.5 h5" stroke="#0a2352" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* mid hills */}
      <path clipPath="url(#em-clip)" d="M0 100 L0 82 C50 70 92 80 140 74 S232 70 272 77 S306 75 320 79 L320 100Z" fill="#139c9c" opacity="0.6" />

      {/* Sigiriya rock */}
      <g>
        <path d="M148 80 L152 58 L158 52 L164 51 L181 51 L187 55 L192 80Z" fill="#0a2352" opacity="0.94" />
        <path d="M153 60 L160 54 M153 66 L186 66" stroke="#fff" strokeOpacity="0.2" strokeWidth="1" />
        <g fill="#139c9c">
          <circle cx="160" cy="50" r="3.4" />
          <circle cx="168" cy="48.5" r="4.2" />
          <circle cx="177" cy="49.5" r="3.6" />
          <circle cx="184" cy="52" r="2.6" />
        </g>
        {/* the famous staircase, as tiny lit steps */}
        <path d="M185 78 L181 70 L184 64 L180 58" fill="none" stroke="#f7941d" strokeWidth="1.2" strokeDasharray="1.5 2" strokeLinecap="round" />
      </g>

      {/* front hill */}
      <path clipPath="url(#em-clip)" d="M0 100 L0 90 C60 83 122 92 184 88 S274 85 320 90 L320 100Z" fill="#0a2352" />

      {/* palms, swaying */}
      {[
        { x: 280, h: 40, lean: -5, d: 0 },
        { x: 300, h: 30, lean: 6, d: 1.2 },
      ].map((p, i) => (
        <g key={i}>
          {!still && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              values={`-1.6 ${p.x} 90; 1.8 ${p.x} 90; -1.6 ${p.x} 90`}
              dur={`${4.5 + i}s`}
              begin={`${p.d}s`}
              repeatCount="indefinite"
            />
          )}
          <path d={`M${p.x} 90 Q${p.x + p.lean * 0.4} ${90 - p.h / 2} ${p.x + p.lean} ${90 - p.h}`} stroke="#0a2352" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <g transform={`translate(${p.x + p.lean} ${90 - p.h})`} stroke="#0a2352" strokeWidth="1.8" fill="none" strokeLinecap="round">
            <path d="M0 0 Q-9 -6 -15 2" />
            <path d="M0 0 Q-7 -11 -12 -8" />
            <path d="M0 0 Q0 -12 5 -13" />
            <path d="M0 0 Q9 -8 15 0" />
            <path d="M0 0 Q8 -2 12 6" />
            <path d="M0 0 Q-6 0 -10 7" />
          </g>
          <circle cx={p.x + p.lean} cy={90 - p.h + 1.5} r="1.6" fill="#f7941d" />
        </g>
      ))}

      {/* route: dotted guide + drawing trail */}
      <path d={ARC} fill="none" stroke="#0a2352" strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="1.5 5" strokeLinecap="round" />
      <path d={ARC} fill="none" stroke="url(#em-trail)" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={still ? 0 : 1}>
        {!still && (
          <>
            <animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.7;1" dur={CYCLE} repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.86;1" dur={CYCLE} repeatCount="indefinite" />
          </>
        )}
      </path>

      {/* start / end pins */}
      <g>
        <circle cx="40" cy="50" r="3.2" fill="#0a2352" />
        <circle cx="40" cy="50" r="3.2" fill="none" stroke="#139c9c" strokeWidth="1.4">
          {!still && (
            <>
              <animate attributeName="r" values="3;11" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0" dur="2.6s" repeatCount="indefinite" />
            </>
          )}
        </circle>
        <circle cx="292" cy="26" r="3.2" fill="#f7941d" />
      </g>

      {/* the plane */}
      <g>
        {still ? (
          <g transform="translate(292 26) rotate(28)">
            <Plane />
          </g>
        ) : (
          <g>
            <animateMotion dur={CYCLE} repeatCount="indefinite" rotate="auto" path={ARC} keyPoints="0;1;1" keyTimes="0;0.7;1" calcMode="linear" />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.04;0.86;1" dur={CYCLE} repeatCount="indefinite" />
            <Plane />
          </g>
        )}
      </g>
    </motion.svg>
  );
}

function Plane() {
  return (
    <g>
      <path d="M11 0 -8 -7 -4 0 -8 7Z" fill="#f7941d" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M11 0 -4 0" stroke="#c9700b" strokeWidth="1" />
    </g>
  );
}
