/**
 * Consistent geometric logo-marks for placeholder companies.
 * Monochrome (currentColor) so they tint to context (ink / ink-on-amber / slate).
 * Swap these for real client SVGs when available.
 */

type Mark =
  | "peak"
  | "cloud"
  | "layers"
  | "spark"
  | "hex"
  | "orbit"
  | "bolt"
  | "grid"
  | "wave"
  | "prism";

const paths: Record<Mark, React.ReactNode> = {
  peak: <path d="M2 20 L8.5 7 L12.5 13.5 L16.5 5.5 L22 20 Z" />,
  cloud: (
    <path d="M7.5 19 A4.5 4.5 0 0 1 7 10 A5.5 5.5 0 0 1 17.4 11 A3.8 3.8 0 0 1 16.5 19 Z" />
  ),
  layers: (
    <>
      <rect x="4" y="5.5" width="16" height="3.2" rx="1.6" />
      <rect x="4" y="10.4" width="16" height="3.2" rx="1.6" />
      <rect x="4" y="15.3" width="16" height="3.2" rx="1.6" />
    </>
  ),
  spark: (
    <path d="M12 2 L13.8 9.4 L21.5 12 L13.8 14.6 L12 22 L10.2 14.6 L2.5 12 L10.2 9.4 Z" />
  ),
  hex: (
    <path
      d="M12 3 L19.5 7.3 L19.5 16.7 L12 21 L4.5 16.7 L4.5 7.3 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  ),
  orbit: (
    <>
      <circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="4.5" r="2.4" />
    </>
  ),
  bolt: <path d="M13.5 2 L5 13 h5 l-1.5 9 L18 10 h-5 z" />,
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
    </>
  ),
  wave: (
    <path
      d="M2 15 C 6 6, 10 6, 12 12 S 18 18, 22 9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  ),
  prism: (
    <>
      <path d="M12 3 L21 19 H3 Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12 3 L12 19" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </>
  ),
};

export default function CompanyLogo({
  mark,
  className,
}: {
  mark: Mark;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      {paths[mark]}
    </svg>
  );
}

export type { Mark };
