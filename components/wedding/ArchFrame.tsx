// Shared pointed-arch geometry (400 x 560 box)
export const ARCH_OUTER =
  "M16 556 V250 C16 150 110 80 200 8 C290 80 384 150 384 250 V556 Z";
export const ARCH_INNER =
  "M30 556 V252 C30 160 118 92 200 30 C282 92 370 160 370 252 V556";

interface ArchFrameProps {
  fill?: string;
  stroke?: string;
  className?: string;
}

/** Pointed-arch outline that stretches to fill its (400:560) parent. */
export function ArchFrame({
  fill = "rgba(255,253,248,0.9)",
  stroke = "#B08A50",
  className = "",
}: ArchFrameProps) {
  return (
    <svg
      viewBox="0 0 400 560"
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full overflow-visible ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={ARCH_OUTER}
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={ARCH_INNER}
        stroke={stroke}
        strokeWidth="1"
        opacity="0.75"
        vectorEffect="non-scaling-stroke"
      />
      <polygon points="200,-2 208,8 200,18 192,8" fill={stroke} />
    </svg>
  );
}
