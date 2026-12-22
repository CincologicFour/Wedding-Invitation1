/** Thin geometric band used between sections. */
export function GeoDivider() {
  return (
    <div className="flex justify-center py-6" aria-hidden="true">
      <svg viewBox="0 0 320 28" className="w-[260px] md:w-[320px]" fill="none">
        <defs>
          <linearGradient id="geo-l" x1="0" x2="1">
            <stop offset="0" stopColor="#B08A50" stopOpacity="0" />
            <stop offset="1" stopColor="#B08A50" />
          </linearGradient>
          <linearGradient id="geo-r" x1="1" x2="0">
            <stop offset="0" stopColor="#B08A50" stopOpacity="0" />
            <stop offset="1" stopColor="#B08A50" />
          </linearGradient>
        </defs>
        <line x1="0" y1="14" x2="118" y2="14" stroke="url(#geo-l)" strokeWidth="1" />
        <line x1="202" y1="14" x2="320" y2="14" stroke="url(#geo-r)" strokeWidth="1" />
        {/* eight-pointed star */}
        <g stroke="#B08A50" strokeWidth="1.2" fill="none">
          <rect x="146" y="2" width="24" height="24" />
          <rect x="146" y="2" width="24" height="24" transform="rotate(45 158 14)" />
        </g>
        <circle cx="158" cy="14" r="3" fill="#B08A50" />
        {/* small diamonds */}
        <polygon points="126,14 131,9 136,14 131,19" fill="#B08A50" />
        <polygon points="180,14 185,9 190,14 185,19" fill="#B08A50" />
      </svg>
    </div>
  );
}
