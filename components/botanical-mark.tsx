export function BotanicalMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 420"
      role="img"
      aria-label="Line drawing of a tomato stem with leaves and two fruit"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* main stem */}
      <path d="M166 400c-4-58-6-116-3-172 2-38 8-77 18-112" strokeWidth="1.4" />
      <path d="M163 400c-2-14-6-26-13-38" strokeWidth="1.2" opacity="0.7" />

      {/* left branch + leaf */}
      <path d="M167 300c-16-6-30-16-40-31" strokeWidth="1.2" />
      <path
        d="M127 269c-16-11-34-14-50-8 3 18 14 33 31 40 14 6 28 3 38-6-5-10-10-18-19-26Z"
        strokeWidth="1.4"
      />
      <path d="M127 269c-16 2-32 8-45 17" strokeWidth="1" opacity="0.6" />

      {/* right branch + leaf */}
      <path d="M170 236c20-5 39-16 52-32" strokeWidth="1.2" />
      <path
        d="M222 204c16-8 31-9 44-1-4 17-16 29-32 33-13 3-26-1-34-10 6-9 13-16 22-22Z"
        strokeWidth="1.4"
      />
      <path d="M222 204c12 4 23 11 33 20" strokeWidth="1" opacity="0.6" />

      {/* upper leaves */}
      <path d="M180 136c-9-19-10-40-3-58 17 8 28 23 30 41 2 13-2 25-11 33-7-4-12-9-16-16Z" strokeWidth="1.4" />
      <path d="M178 116c10 7 19 15 27 25" strokeWidth="1" opacity="0.6" />
      <path d="M188 150c16-13 36-18 54-13-4 17-17 31-34 36-12 4-24 1-33-7 3-6 7-11 13-16Z" strokeWidth="1.4" />
      <path d="M204 158c12-4 24-8 34-14" strokeWidth="1" opacity="0.6" />

      {/* fruit on stem */}
      <path
        d="M140 341c-12-2-21-13-20-26 1-16 15-28 31-28 17 0 30 12 31 28 1 15-9 27-23 29-7 1-13 0-19-3Z"
        strokeWidth="1.4"
      />
      <path d="M140 287c4-6 10-9 16-8 7 1 11 5 13 10" strokeWidth="1.2" />
      <path d="M147 288c-1-8 1-14 5-19M158 287c1-8 4-13 9-17" strokeWidth="1.2" />
      <path d="M148 316c5-4 14-5 20-1" strokeWidth="1" opacity="0.5" />

      {/* ground line */}
      <path d="M96 400h150" strokeWidth="1" opacity="0.5" />
      <path d="M112 407h44M196 407h38" strokeWidth="1" opacity="0.3" />

      {/* small flyaway seed marks */}
      <path d="M258 84c6-10 13-14 22-13" strokeWidth="1" opacity="0.35" />
      <path d="M266 66c5-7 11-10 18-9" strokeWidth="1" opacity="0.25" />
    </svg>
  );
}
