/** One path per letter of "ktdevv", so each casts its own shadow. */
const LETTERS = [
  'M5 10v26M16 20l-11 9M10 25l7 11',
  'M24 13v18q0 5 6 5h1M21 20h10',
  'M54 10v26M54 28a8 8 0 1 0-16 0 8 8 0 1 0 16 0',
  'M61 28h16a8 8 0 1 0-2.3 5.7',
  'M83 20l7 16 7-16',
  'M102 20l7 16 7-16',
];

/** The wordmark. /favicon.svg carries the short "kt" form. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 4 122 40" className={className} fill="none" aria-hidden="true">
      <g strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {LETTERS.map((d, i) => (
          <path
            key={d}
            d={d}
            // "kt" in the accent colour, "devv" in the text colour; both follow the theme.
            className={i < 2 ? 'stroke-accent' : 'stroke-ink'}
            style={{ filter: 'drop-shadow(1.5px 2.5px 1.5px rgb(0 0 0 / 0.35))' }}
          />
        ))}
      </g>
    </svg>
  );
}
