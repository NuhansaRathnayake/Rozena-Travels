/* One-colour line pictograms for the Activities cards. They draw with currentColor,
   so each card can tint them. Every icon sits on the same 96 x 96 grid. */

const Svg = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
);

type P = { className?: string };

export const Safari = ({ className }: P) => (
  <Svg className={className}>
    <path d="M12 64V50l10-4 10-16h34l10 16h10v18" />
    <path d="M36 34l-6 12h16V34zM52 34v12h18L62 34z" />
    <path d="M34 26h30M38 26v4M60 26v4" />
    <path d="M12 64h10M38 64h22M76 64h10" />
    <circle cx="30" cy="66" r="8" />
    <circle cx="68" cy="66" r="8" />
    <circle cx="30" cy="66" r="2.5" />
    <circle cx="68" cy="66" r="2.5" />
    <path d="M4 56h6M2 62h5" />
  </Svg>
);

export const Cooking = ({ className }: P) => (
  <Svg className={className}>
    <path d="M24 48q-2 28 24 30t24-30z" />
    <path d="M20 48h56" />
    <path d="M30 48q18-20 36 0" />
    <circle cx="48" cy="31" r="3" />
    <path d="M40 26q-4-5 0-9t0-9M56 26q4-5 0-9t0-9" />
    <path d="M34 82h28" />
  </Svg>
);

export const TukTuk = ({ className }: P) => (
  <Svg className={className}>
    <path d="M16 54V32q0-10 12-10h28q6 0 8 6l6 14" />
    <path d="M50 22v32M26 54V44h20v10" />
    <path d="M70 42l6 20M64 40h10" />
    <path d="M12 54h56" />
    <circle cx="30" cy="66" r="9" />
    <circle cx="30" cy="66" r="2.5" />
    <circle cx="78" cy="68" r="7" />
    <circle cx="78" cy="68" r="2.2" />
    <path d="M8 50h-5M10 58H4" />
  </Svg>
);

export const Train = ({ className }: P) => (
  <Svg className={className}>
    <rect x="24" y="12" width="48" height="56" rx="12" />
    <rect x="32" y="22" width="32" height="20" rx="5" />
    <path d="M48 22v20" />
    <circle cx="36" cy="56" r="4" />
    <circle cx="60" cy="56" r="4" />
    <path d="M30 66h36" />
    <path d="M32 72l-10 14M64 72l10 14M26 80h44M24 86h48" />
  </Svg>
);

export const Snorkel = ({ className }: P) => (
  <Svg className={className}>
    <rect x="18" y="26" width="50" height="30" rx="12" />
    <rect x="24" y="32" width="15" height="18" rx="6" />
    <rect x="47" y="32" width="15" height="18" rx="6" />
    <path d="M39 42h8M43 26v6" />
    <path d="M18 38q-8 2-8 10" />
    <path d="M68 36h10V14h8" />
    <circle cx="76" cy="58" r="2" />
    <circle cx="84" cy="50" r="1.6" />
    <path d="M8 72q8-8 16 0t16 0 16 0 16 0 16 0M8 84q8-8 16 0t16 0 16 0 16 0 16 0" />
  </Svg>
);

export const Boat = ({ className }: P) => (
  <Svg className={className}>
    <path d="M12 58h72l-10 16H22z" />
    <path d="M30 58V40M66 58V40" />
    <path d="M24 40h48Q62 24 48 24T24 40z" />
    <path d="M76 18q4-5 8 0 4-5 8 0" />
    <path d="M8 82q8-6 16 0t16 0 16 0 16 0 16 0" />
  </Svg>
);

export const BullockCart = ({ className }: P) => (
  <Svg className={className}>
    <path d="M22 44Q22 20 50 20t28 24" />
    <path d="M18 44h64v8H18z" />
    <circle cx="38" cy="64" r="18" />
    <circle cx="38" cy="64" r="4" />
    <path d="M38 46v36M20 64h36M25 51l26 26M51 51L25 77" />
    <path d="M82 48h10M92 48v14" />
    <path d="M8 84h84" />
  </Svg>
);

export const Drum = ({ className }: P) => (
  <Svg className={className}>
    <ellipse cx="22" cy="54" rx="8" ry="18" />
    <ellipse cx="74" cy="54" rx="8" ry="18" />
    <path d="M22 36q26-8 52 0M22 72q26 8 52 0" />
    <path d="M30 38l8 32 8-30 8 32 8-30 6 26" />
    <path d="M48 8q-8 8 0 14 8-6 0-14z" />
    <path d="M30 16q-5 5 0 9 5-4 0-9zM66 16q-5 5 0 9 5-4 0-9z" />
  </Svg>
);

export const Hiking = ({ className }: P) => (
  <Svg className={className}>
    <path d="M6 80L34 38l14 20 14-28 28 50z" />
    <path d="M28 47l6-9 6 9M56 40l6-10 6 10" />
    <path d="M62 30V14l12 5-12 5" />
    <path d="M52 80q-12-6 0-12t4-14" strokeDasharray="1 6" />
    <circle cx="18" cy="22" r="6" />
  </Svg>
);

export const Whale = ({ className }: P) => (
  <Svg className={className}>
    <path d="M44 76C44 62 46 54 46 48 38 46 30 40 24 30c10-2 18 2 24 8 6-6 14-10 24-8-6 10-14 16-22 18 0 6 2 14 2 28" />
    <path d="M8 76q8-7 16 0t16 0 16 0 16 0 16 0" />
    <circle cx="26" cy="20" r="2" />
    <circle cx="70" cy="18" r="2" />
    <circle cx="48" cy="14" r="1.6" />
  </Svg>
);

export const TeaCup = ({ className }: P) => (
  <Svg className={className}>
    <path d="M22 48h42v8q0 16-21 16T22 56z" />
    <path d="M64 52h6q8 0 8 8t-8 8h-7" />
    <path d="M14 80h58" />
    <path d="M34 40q-4-5 0-9t0-9M48 40q-4-5 0-9t0-9" />
    <path d="M68 38q0-18 16-22 2 16-16 22z" />
    <path d="M68 38l12-16" />
  </Svg>
);

export const StiltFisher = ({ className }: P) => (
  <Svg className={className}>
    <path d="M44 50v36M38 50h18" />
    <circle cx="50" cy="26" r="5" />
    <path d="M50 32l-2 18M48 50l10 5v10M50 38l10-6" />
    <path d="M60 32l22-20M82 12v46" />
    <circle cx="82" cy="61" r="2" />
    <path d="M8 76q8-6 16 0t16 0 16 0 16 0 16 0M8 86q8-6 16 0t16 0 16 0 16 0 16 0" />
  </Svg>
);

export const Lotus = ({ className }: P) => (
  <Svg className={className}>
    <circle cx="48" cy="24" r="8" />
    <path d="M48 32v20" />
    <path d="M48 38c-8 2-14 8-22 16M48 38c8 2 14 8 22 16" />
    <path d="M26 54q8 6 22 2 14 4 22-2" />
    <path d="M20 64q14-10 28-4 14-6 28 4-12 12-28 8-16 4-28-8z" />
    <path d="M30 80q18 6 36 0" />
    <path d="M48 8v-3M34 14l-2-2M62 14l2-2" />
  </Svg>
);

export const ICONS: Record<string, (p: P) => React.ReactElement> = {
  safari: Safari,
  cooking: Cooking,
  tuktuk: TukTuk,
  train: Train,
  snorkel: Snorkel,
  boat: Boat,
  cart: BullockCart,
  dance: Drum,
  hiking: Hiking,
  whale: Whale,
  tea: TeaCup,
  stilt: StiltFisher,
  meditation: Lotus,
};
