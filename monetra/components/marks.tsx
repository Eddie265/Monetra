import icons from "@/lib/icons.json";

export const M_PATH = "M0 0L18.4 0L50 34L81.6 0L100 0L100 100L80 100L80 46L60 46L60 100L40 100L40 46L20 46L20 100L0 100Z";
export const LETTERS: [string, number, string][] = [
  ["M", 0, M_PATH],
  ["O", 107, "M0 50A51.5 51.5 0 1 1 103 50A51.5 51.5 0 1 1 0 50ZM20.8 50A30.7 30.7 0 1 0 82.2 50A30.7 30.7 0 1 0 20.8 50Z"],
  ["N", 218, "M0 0L24.4 0L70 68.768L70 0L90 0L90 100L65.6 100L20 31.232L20 100L0 100Z"],
  ["E", 321, "M0 0L74 0L74 20L20 20L20 40L74 40L74 60L20 60L20 80L74 80L74 100L0 100Z"],
  ["T", 402, "M0 0L84 0L84 20L52 20L52 100L32 100L32 20L0 20Z"],
  ["R", 495, "M0 0H50A30 30 0 0 1 62.6 57.225L84 100H59.6L44.4 60H20V100H0ZM20 20V40H50A10 10 0 0 0 50 20Z"],
  ["A", 581, "M40.4 0L63.6 0L104 100L82 100L74.324 81L29.676 81L22 100L0 100ZM52 25.743L37.352 62L66.648 62Z"],
];

/** The wordmark, drawn from the brand file. `equals` fills the two gaps of the E. */
export function Wordmark({ equals, className }: { equals?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 -2 685 104" fill="currentColor" role="img" aria-label="Monetra">
      {equals && (
        <g fill={equals} className="wm-eq">
          <rect x="340" y="19" width="55" height="22" />
          <rect x="340" y="59" width="55" height="22" />
        </g>
      )}
      {LETTERS.map(([n, x, d]) => (
        <path key={n} d={d} transform={`translate(${x} 0)`} fillRule="evenodd" />
      ))}
    </svg>
  );
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path d={M_PATH} />
    </svg>
  );
}

export type IconName = keyof typeof icons;
export const ICONS = Object.keys(icons) as IconName[];
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      className={`icon ${className ?? ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}

/** The equals device: two bars and a gap, all the same height. */
export function Equals({ className }: { className?: string }) {
  return (
    <span className={`equals ${className ?? ""}`} aria-hidden="true">
      <i />
      <i />
    </span>
  );
}
