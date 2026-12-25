"use client";

import { useId } from "react";
import type { Kind } from "@/lib/tours";

/** Flat 2D destination scenes in the Rozena palette. viewBox 120 x 90. */
const C = {
  navy: "#0a2352",
  navy2: "#0f3070",
  teal: "#139c9c",
  teal2: "#3fc4c0",
  sun: "#f7941d",
  sun2: "#ffb457",
  sand: "#fbf6ec",
  sand2: "#f1e8d4",
  leaf: "#2f9e6b",
  leaf2: "#1f6f4f",
  leaf3: "#7ccf8e",
  roof: "#c8553d",
  stone: "#8a97a8",
  stone2: "#5f6f85",
};

type Sky = [string, string];
const SKY: Record<Kind, Sky> = {
  plane: ["#6fd3f0", "#d9f3fb"],
  boat: ["#ffb457", "#ffe7c2"],
  dolphin: ["#58c6e4", "#d6f3fa"],
  safari: ["#ffcf8a", "#fff0d4"],
  stupa: ["#7fd0ee", "#e6f6fb"],
  kovil: ["#ffa86b", "#ffe3cf"],
  reef: ["#1fb5c7", "#9be7e8"],
  elephant: ["#ffc98a", "#fff1da"],
  rock: ["#82cdea", "#eaf7fb"],
  cave: ["#e9c27a", "#fbe9c4"],
  temple: ["#6cc5e8", "#e0f4fa"],
  tea: ["#a8e0e8", "#f1fbf7"],
  mountain: ["#8fb8e8", "#e8f0fb"],
  bridge: ["#9ad8ea", "#edf9fb"],
  rainforest: ["#8fdcc0", "#e4f8ef"],
  city: ["#ff9f6b", "#ffe0cc"],
  fort: ["#7cd0ee", "#e6f7fb"],
  beach: ["#68cdea", "#e3f6fb"],
};

const Sun = ({ x = 98, y = 20, r = 9 }: { x?: number; y?: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r + 6} fill={C.sun2} opacity=".35" />
    <circle cx={x} cy={y} r={r} fill={C.sun} />
  </g>
);
const Cloud = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity=".9">
    <ellipse cx="10" cy="8" rx="10" ry="5" />
    <ellipse cx="19" cy="5" rx="7" ry="5" />
    <ellipse cx="4" cy="6" rx="5" ry="4" />
  </g>
);
const Palm = ({ x, y, h = 38, lean = 6 }: { x: number; y: number; h?: number; lean?: number }) => (
  <g>
    <path d={`M${x} ${y} Q${x + lean * 0.4} ${y - h / 2} ${x + lean} ${y - h}`} stroke="#7a4a2a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <g transform={`translate(${x + lean} ${y - h})`} fill={C.leaf}>
      <path d="M0 0 Q-12 -4 -18 4 Q-8 0 0 2Z" />
      <path d="M0 0 Q12 -4 18 4 Q8 0 0 2Z" />
      <path d="M0 0 Q-6 -12 -14 -10 Q-4 -8 0 0Z" fill={C.leaf2} />
      <path d="M0 0 Q6 -12 14 -10 Q4 -8 0 0Z" fill={C.leaf2} />
      <path d="M0 0 Q0 -12 2 -14 Q4 -6 0 0Z" />
    </g>
  </g>
);
const Waves = ({ y, color = C.teal, h = 90 }: { y: number; color?: string; h?: number }) => (
  <g>
    <rect x="0" y={y} width="120" height={h - y} fill={color} />
    <path d={`M0 ${y + 4} q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" fill="none" />
    <path d={`M-6 ${y + 12} q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} stroke="#fff" strokeOpacity=".3" strokeWidth="1.2" fill="none" />
  </g>
);

function Scene({ kind }: { kind: Kind }) {
  switch (kind) {
    case "plane":
      return (
        <g>
          <Cloud x={8} y={54} s={1.2} />
          <Cloud x={78} y={16} />
          <path d="M14 70 C 40 66, 52 54, 70 44" stroke="#fff" strokeWidth="2.5" strokeDasharray="1 5" strokeLinecap="round" fill="none" />
          <g transform="translate(78 36) rotate(-28)">
            <path d="M26 0 -18 -17 -8 0 -18 17Z" fill={C.sun} />
            <path d="M26 0 -8 0 -18 17Z" fill="#e07a00" />
            <path d="M-8 0 -18 -17 -12 0Z" fill={C.sun2} />
          </g>
          <rect x="0" y="76" width="120" height="14" fill={C.navy2} opacity=".9" />
          <rect x="22" y="72" width="30" height="5" fill={C.sand} />
          <rect x="52" y="68" width="3" height="9" fill={C.sand} />
        </g>
      );
    case "boat":
      return (
        <g>
          <Sun x={88} y={46} r={11} />
          <Waves y={58} color={C.navy2} />
          <path d="M22 62 L98 62 Q88 76 72 76 L42 76 Q30 76 22 62Z" fill={C.sun} />
          <path d="M22 62 L98 62 L96 65 L24 65Z" fill="#fff" opacity=".7" />
          <path d="M60 60 L60 22 L84 56Z" fill={C.sand} />
          <path d="M60 60 L60 30 L40 56Z" fill={C.teal2} />
          <rect x="59" y="18" width="2" height="44" fill="#7a4a2a" />
          <path d="M104 68 L112 68 M24 70 L8 74" stroke="#7a4a2a" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case "dolphin":
      return (
        <g>
          <Sun x={20} y={20} r={7} />
          <Waves y={56} color={C.teal} />
          <g transform="translate(60 40) rotate(-12)">
            <path d="M-34 14 Q-22 -22 8 -12 Q26 -6 34 -16 Q30 -2 22 4 Q10 14 -8 16 Q-24 20 -34 14Z" fill={C.navy2} />
            <path d="M-4 -12 Q-2 -26 8 -28 Q4 -18 6 -10Z" fill={C.navy2} />
            <path d="M-6 14 Q-2 24 -14 24 Q-8 20 -12 14Z" fill={C.navy} />
            <path d="M-30 12 Q-8 16 22 4 Q8 14 -10 18 Q-24 20 -30 12Z" fill="#cfe9f2" />
            <circle cx="-22" cy="6" r="1.4" fill="#fff" />
          </g>
          <g fill="#fff" opacity=".85">
            <circle cx="40" cy="58" r="2" /><circle cx="46" cy="53" r="1.5" /><circle cx="78" cy="57" r="2" /><circle cx="84" cy="52" r="1.4" />
          </g>
        </g>
      );
    case "safari":
      return (
        <g>
          <Sun x={96} y={22} r={10} />
          <path d="M0 62 Q30 52 60 60 T120 56 V90 H0Z" fill={C.leaf3} />
          <path d="M0 72 Q40 64 80 72 T120 70 V90 H0Z" fill={C.leaf} />
          <g>
            <rect x="14" y="40" width="2" height="22" fill="#7a4a2a" />
            <path d="M6 42 Q15 30 26 42 Q16 38 6 42Z" fill={C.leaf2} />
          </g>
          <g transform="translate(40 40)">
            <path d="M0 22 L0 12 Q0 6 6 6 L28 6 L36 14 L50 15 Q54 15 54 20 L54 24 L0 24Z" fill={C.sun} />
            <path d="M8 8 L26 8 L32 14 L8 14Z" fill="#cfeef7" />
            <rect x="4" y="2" width="30" height="3" rx="1.5" fill={C.navy} />
            <circle cx="12" cy="26" r="6" fill={C.navy} /><circle cx="12" cy="26" r="2.4" fill={C.sand} />
            <circle cx="42" cy="26" r="6" fill={C.navy} /><circle cx="42" cy="26" r="2.4" fill={C.sand} />
          </g>
          <path d="M92 70 q3 -8 6 0 M100 72 q3 -7 6 0" stroke={C.leaf2} strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      );
    case "stupa":
      return (
        <g>
          <Cloud x={6} y={14} />
          <Cloud x={86} y={26} s={.8} />
          <rect x="0" y="74" width="120" height="16" fill={C.leaf3} />
          <rect x="26" y="68" width="68" height="8" fill={C.sand2} />
          <rect x="32" y="62" width="56" height="7" fill={C.sand} />
          <path d="M34 62 Q34 24 60 24 Q86 24 86 62Z" fill="#fff" />
          <path d="M34 62 Q34 24 60 24 Q60 40 56 62Z" fill={C.sand2} opacity=".7" />
          <rect x="52" y="18" width="16" height="6" fill={C.sand} />
          <rect x="55" y="12" width="10" height="6" fill="#fff" />
          <path d="M60 4 L63 12 L57 12Z" fill={C.sun} />
          <rect x="34" y="56" width="52" height="2.5" fill={C.sun} />
        </g>
      );
    case "kovil":
      return (
        <g>
          <Palm x={14} y={78} h={42} lean={5} />
          <Palm x={108} y={78} h={34} lean={-5} />
          <rect x="0" y="78" width="120" height="12" fill={C.sand2} />
          <rect x="38" y="66" width="44" height="12" fill={C.roof} />
          <rect x="42" y="56" width="36" height="10" fill={C.sun} />
          <rect x="46" y="47" width="28" height="9" fill={C.teal} />
          <rect x="50" y="39" width="20" height="8" fill={C.sun2} />
          <rect x="53" y="32" width="14" height="7" fill={C.roof} />
          <rect x="56" y="26" width="8" height="6" fill={C.teal2} />
          <path d="M60 14 L62 26 L58 26Z" fill={C.sun} />
          <rect x="55" y="68" width="10" height="10" rx="5" fill={C.navy} />
        </g>
      );
    case "reef":
      return (
        <g>
          <rect x="0" y="62" width="120" height="28" fill={C.sand2} />
          <path d="M16 70 V50 M16 58 L8 50 M16 54 L24 46" stroke={C.sun} strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M96 72 V46 M96 60 L106 52 M96 54 L88 46" stroke="#e86a8a" strokeWidth="4" strokeLinecap="round" fill="none" />
          <g fill={C.teal2}><ellipse cx="46" cy="66" rx="9" ry="6" /><ellipse cx="62" cy="68" rx="7" ry="5" /></g>
          <g transform="translate(56 30)">
            <path d="M0 8 Q10 -6 24 8 Q10 22 0 8Z" fill={C.sun} />
            <path d="M24 8 L34 0 L34 16Z" fill={C.sun2} />
            <circle cx="6" cy="6" r="1.6" fill={C.navy} />
            <path d="M10 2 V14 M15 2 V14" stroke="#fff" strokeWidth="2" />
          </g>
          <g transform="translate(20 22) scale(.7)">
            <path d="M0 8 Q10 -6 24 8 Q10 22 0 8Z" fill={C.navy} opacity=".7" />
            <path d="M24 8 L34 0 L34 16Z" fill={C.navy} opacity=".7" />
          </g>
          <g fill="#fff" opacity=".7"><circle cx="38" cy="30" r="2" /><circle cx="42" cy="22" r="1.4" /><circle cx="84" cy="30" r="2" /></g>
        </g>
      );
    case "elephant":
      return (
        <g>
          <Sun x={20} y={20} r={8} />
          <path d="M0 66 Q40 58 80 66 T120 64 V90 H0Z" fill={C.leaf3} />
          <rect x="0" y="76" width="120" height="14" fill={C.leaf} />
          <g transform="translate(18 24)">
            <path d="M18 14 Q20 2 36 2 Q58 0 70 14 Q76 22 74 40 L74 50 L64 50 L62 40 L38 42 L36 50 L26 50 L24 40 Q8 40 10 24Z" fill={C.stone} />
            <path d="M18 14 Q8 12 4 24 Q2 40 10 52 L16 52 Q12 40 14 28 Q18 22 22 18Z" fill={C.stone2} />
            <path d="M20 14 Q10 6 12 -2 Q24 -2 32 8Z" fill={C.stone2} />
            <path d="M16 32 Q8 34 8 42" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="22" cy="16" r="1.6" fill={C.navy} />
            <path d="M72 18 Q82 22 80 34" stroke={C.stone2} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        </g>
      );
    case "rock":
      return (
        <g>
          <Sun x={100} y={18} r={8} />
          <Cloud x={6} y={12} />
          <path d="M0 74 Q30 64 60 72 T120 70 V90 H0Z" fill={C.leaf} />
          <path d="M34 74 L40 28 Q42 20 52 20 L78 20 Q86 20 88 28 L94 74Z" fill="#b36a47" />
          <path d="M34 74 L40 28 Q42 20 52 20 L56 20 L52 74Z" fill="#8d4f35" opacity=".7" />
          <path d="M42 22 Q50 12 58 16 Q64 8 72 15 Q80 12 86 22Z" fill={C.leaf2} />
          <circle cx="50" cy="17" r="4" fill={C.leaf} /><circle cx="70" cy="15" r="4.5" fill={C.leaf} />
          <path d="M58 74 L64 56 L62 44 L70 32" stroke={C.sand} strokeWidth="1.6" fill="none" strokeDasharray="2 2" />
          <path d="M0 80 Q30 72 60 80 T120 78 V90 H0Z" fill={C.leaf2} />
        </g>
      );
    case "cave":
      return (
        <g>
          <path d="M0 90 V36 Q10 14 40 12 Q80 8 104 18 Q120 24 120 40 V90Z" fill="#a9855b" />
          <path d="M0 90 V50 Q8 30 24 28 L30 90Z" fill="#8c6a43" opacity=".6" />
          <path d="M28 90 V50 Q28 28 60 28 Q92 28 92 50 V90Z" fill={C.navy} />
          <path d="M28 90 V52 Q28 34 60 34 Q86 34 88 52 V90Z" fill="#162c5e" />
          <g transform="translate(60 56)">
            <circle cx="0" cy="-14" r="7" fill={C.sun} />
            <path d="M-4 -22 Q0 -30 4 -22Z" fill={C.sun2} />
            <path d="M-14 22 Q-16 0 -6 -6 H6 Q16 0 14 22Z" fill={C.sun} />
            <path d="M-14 22 H14 L18 26 H-18Z" fill={C.sun2} />
            <circle cx="0" cy="-14" r="14" fill="none" stroke={C.sun2} strokeWidth="1" opacity=".5" />
          </g>
          <path d="M14 18 Q20 8 30 12" stroke={C.leaf} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "temple":
      return (
        <g>
          <Cloud x={4} y={10} />
          <path d="M104 14 q-8 6 -4 14 M110 20 q-8 4 -6 14" stroke={C.leaf2} strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="0" y="76" width="120" height="14" fill={C.sand2} />
          <rect x="22" y="64" width="76" height="12" fill="#fff" />
          <g fill={C.sand2}>{[26, 38, 50, 62, 74, 86].map((x) => <path key={x} d={`M${x} 64 q5 -8 10 0Z`} />)}</g>
          <path d="M40 64 V38 H80 V64Z" fill="#fff" />
          <path d="M40 38 H60 V64 H40Z" fill={C.sand2} opacity=".6" />
          <path d="M34 38 L60 14 L86 38Z" fill={C.roof} />
          <path d="M34 38 L60 14 L60 38Z" fill="#a8412c" opacity=".6" />
          <rect x="58" y="8" width="4" height="8" fill={C.sun} />
          <g fill={C.sun}>{[46, 56, 66, 76].map((x) => <rect key={x} x={x} y="40" width="3" height="20" />)}</g>
          <path d="M54 76 V66 Q60 58 66 66 V76Z" fill={C.navy} />
          <circle cx="104" cy="66" r="3" fill={C.sun} />
        </g>
      );
    case "tea":
      return (
        <g>
          <Cloud x={8} y={10} />
          <Cloud x={84} y={20} s={.8} />
          <path d="M0 50 Q30 30 60 46 T120 40 V90 H0Z" fill={C.leaf3} />
          <path d="M0 64 Q40 44 80 60 T120 56 V90 H0Z" fill={C.leaf} />
          <path d="M0 78 Q40 62 90 74 T120 72 V90 H0Z" fill={C.leaf2} />
          <g stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" fill="none">
            <path d="M6 62 Q40 48 74 62 M10 68 Q44 54 80 68 M16 74 Q50 62 88 74" />
            <path d="M18 84 Q50 74 100 82" />
          </g>
          <g transform="translate(78 54)">
            <circle cx="0" cy="-8" r="3.4" fill="#7a4a2a" />
            <path d="M-4 -12 H4 L2 -15 H-2Z" fill={C.sun} />
            <path d="M-4 -4 Q0 -6 4 -4 L5 8 H-5Z" fill={C.roof} />
            <rect x="6" y="-2" width="5" height="7" rx="1" fill={C.sun2} />
          </g>
          <path d="M0 40 Q20 34 40 40" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>
      );
    case "mountain":
      return (
        <g>
          <Sun x={96} y={20} r={8} />
          <Cloud x={6} y={22} />
          <path d="M-4 74 L34 24 L56 52 L72 34 L124 74Z" fill={C.stone2} />
          <path d="M34 24 L46 40 L38 36 L32 44 L26 34Z" fill="#fff" opacity=".85" />
          <path d="M72 34 L82 48 L74 44 L68 50Z" fill="#fff" opacity=".85" />
          <path d="M-4 80 L26 50 L50 72 L84 46 L124 80Z" fill={C.leaf2} />
          <rect x="0" y="78" width="120" height="12" fill={C.leaf} />
          <g transform="translate(34 22)"><rect width="1.6" height="9" fill={C.navy} /><path d="M1.6 0 L9 2.6 L1.6 5Z" fill={C.sun} /></g>
          <path d="M0 62 Q30 54 60 62" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>
      );
    case "bridge":
      return (
        <g>
          <Cloud x={10} y={8} />
          <path d="M0 56 Q30 34 60 50 T120 44 V90 H0Z" fill={C.leaf3} />
          <path d="M0 70 Q40 52 90 66 T120 62 V90 H0Z" fill={C.leaf} />
          <rect x="6" y="38" width="108" height="8" fill="#d9c9a8" />
          <rect x="6" y="46" width="108" height="3" fill="#bfae8a" />
          <g fill="#d9c9a8">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <path key={i} d={`M${6 + i * 12} 49 h12 v36 h-12z`} />
            ))}
          </g>
          <g fill={C.leaf2}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <path key={i} d={`M${9 + i * 12} 85 V64 Q${12 + i * 12} 54 ${15 + i * 12} 64 V85Z`} />
            ))}
          </g>
          <g transform="translate(24 28)">
            <rect width="40" height="10" rx="2" fill={C.navy2} />
            <rect x="3" y="2" width="6" height="4" fill="#cfeef7" /><rect x="12" y="2" width="6" height="4" fill="#cfeef7" /><rect x="21" y="2" width="6" height="4" fill="#cfeef7" /><rect x="30" y="2" width="6" height="4" fill="#cfeef7" />
            <rect y="7" width="40" height="3" fill={C.sun} />
          </g>
        </g>
      );
    case "rainforest":
      return (
        <g>
          <path d="M0 90 V30 Q20 16 40 26 Q60 8 90 22 Q110 14 120 26 V90Z" fill={C.leaf2} />
          <path d="M62 22 Q58 40 64 56 Q60 66 66 90" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" opacity=".9" />
          <path d="M62 22 Q58 40 64 56 Q60 66 66 90" stroke="#bfeaf2" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse cx="66" cy="86" rx="14" ry="4" fill="#fff" opacity=".7" />
          <g>
            {[[10, 84, 22], [24, 86, 30], [96, 84, 26], [108, 86, 32]].map(([x, y, h], i) => (
              <g key={i}>
                <rect x={x - 1.5} y={y - h} width="3" height={h} fill="#6b4226" />
                <circle cx={x} cy={y - h - 4} r={10} fill={i % 2 ? C.leaf : C.leaf3} />
              </g>
            ))}
          </g>
          <path d="M40 40 q4 -8 8 0 M80 46 q4 -8 8 0" stroke={C.sun} strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      );
    case "city":
      return (
        <g>
          <Sun x={24} y={50} r={12} />
          <g fill={C.navy2}>
            <rect x="20" y="40" width="14" height="40" /><rect x="38" y="30" width="16" height="50" /><rect x="86" y="36" width="14" height="44" /><rect x="102" y="46" width="12" height="34" />
          </g>
          <g fill={C.sun2} opacity=".8">
            {[44, 52, 60, 68].map((y) => <rect key={y} x="42" y={y} width="3" height="3" />)}
            {[44, 54, 64].map((y) => <rect key={y} x="90" y={y} width="3" height="3" />)}
          </g>
          <rect x="68" y="30" width="3" height="50" fill={C.navy} />
          <ellipse cx="69.5" cy="30" rx="7" ry="4" fill={C.navy} />
          <path d="M69.5 8 L69.5 26" stroke={C.navy} strokeWidth="2" />
          <ellipse cx="69.5" cy="20" rx="5" ry="3" fill={C.sun} />
          <Waves y={78} color={C.teal} />
        </g>
      );
    case "fort":
      return (
        <g>
          <Cloud x={8} y={14} />
          <Sun x={100} y={20} r={8} />
          <rect x="0" y="68" width="120" height="22" fill={C.teal} />
          <path d="M0 72 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#fff" strokeOpacity=".55" strokeWidth="1.4" fill="none" />
          <rect x="6" y="56" width="108" height="14" fill={C.sand2} />
          <g fill={C.sand}>{[8, 22, 36, 50, 64, 78, 92, 106].map((x) => <rect key={x} x={x} y="52" width="8" height="5" />)}</g>
          <path d="M50 56 L53 26 H67 L70 56Z" fill="#fff" />
          <path d="M50 56 L53 26 H60 V56Z" fill={C.sand2} opacity=".7" />
          <rect x="52" y="38" width="16" height="3" fill={C.roof} />
          <rect x="54" y="20" width="12" height="7" fill={C.navy} />
          <path d="M52 20 L60 12 L68 20Z" fill={C.roof} />
          <circle cx="60" cy="23.5" r="2" fill={C.sun2} />
        </g>
      );
    case "beach":
    default:
      return (
        <g>
          <Sun x={92} y={20} r={9} />
          <Waves y={52} color={C.teal} />
          <path d="M0 70 Q40 60 80 68 T120 66 V90 H0Z" fill={C.sand} />
          <path d="M0 78 Q40 70 90 76 T120 76 V90 H0Z" fill={C.sand2} />
          <Palm x={30} y={76} h={40} lean={8} />
          <Palm x={44} y={78} h={30} lean={-6} />
          <path d="M82 76 L92 62 L104 76Z" fill={C.sun} />
          <path d="M92 62 L98 76 L104 76Z" fill="#e07a00" />
          <rect x="91.4" y="60" width="1.6" height="18" fill="#7a4a2a" />
        </g>
      );
  }
}

export default function Illustration({ kind, className = "" }: { kind: Kind; className?: string }) {
  const id = useId().replace(/:/g, "");
  const [a, b] = SKY[kind] ?? SKY.beach;
  return (
    <svg viewBox="0 0 120 90" className={className} role="img" aria-label={`${kind} illustration`}>
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <rect width="120" height="90" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#c${id})`}>
        <rect width="120" height="90" fill={`url(#s${id})`} />
        <Scene kind={kind} />
      </g>
    </svg>
  );
}
