type OwlMarkProps = {
  className?: string;
  eyeColor?: string;
  title?: string;
};

/**
 * Geometric owl brand mark, rebuilt as SVG from the Kodelock logo.
 * Body uses currentColor so it can be tinted ink / amber / cream in context.
 */
export default function OwlMark({
  className,
  eyeColor = "var(--cream)",
  title = "Kodelock",
}: OwlMarkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ear tufts */}
      <path
        d="M41 30 L33 9 Q46 16 54 27 Z"
        fill="currentColor"
      />
      <path
        d="M79 30 L87 9 Q74 16 66 27 Z"
        fill="currentColor"
      />
      {/* body */}
      <path
        d="M60 20 C40 20 27 35 27 56 C27 81 40 100 60 100 C80 100 93 81 93 56 C93 35 80 20 60 20 Z"
        fill="currentColor"
      />
      {/* eyes */}
      <circle cx="47.5" cy="51" r="12.5" fill={eyeColor} />
      <circle cx="72.5" cy="51" r="12.5" fill={eyeColor} />
      <circle cx="47.5" cy="51" r="5.6" fill="currentColor" />
      <circle cx="72.5" cy="51" r="5.6" fill="currentColor" />
      {/* beak */}
      <path
        d="M60 57 L65.5 63 L60 70 L54.5 63 Z"
        fill={eyeColor}
      />
      {/* wing feathers */}
      <path
        d="M43 72 C43 84 47 92 53 96"
        stroke={eyeColor}
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />
      <path
        d="M49 74 C49 85 52 92 57 95"
        stroke={eyeColor}
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}
