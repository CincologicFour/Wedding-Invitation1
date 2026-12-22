export function Monogram({ className = "" }: { className?: string }) {
  const script = "var(--font-script), 'Pinyon Script', cursive";
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="A and S monogram"
    >
      {/* outer rings */}
      <circle cx="120" cy="120" r="112" fill="none" stroke="#B08A50" strokeWidth="1.6" />
      <circle cx="120" cy="120" r="104" fill="none" stroke="#B08A50" strokeWidth="0.6" />
      {/* eight-pointed star */}
      <g fill="none" stroke="#B08A50" strokeWidth="0.8" opacity="0.55">
        <rect x="52" y="52" width="136" height="136" />
        <rect x="52" y="52" width="136" height="136" transform="rotate(45 120 120)" />
      </g>
      {/* compass diamonds on the ring */}
      {[
        [120, 8],
        [232, 120],
        [120, 232],
        [8, 120],
      ].map(([x, y], i) => (
        <polygon
          key={i}
          points={`${x},${y - 6} ${x + 6},${y} ${x},${y + 6} ${x - 6},${y}`}
          fill="#B08A50"
        />
      ))}
      {/* letters */}
      <text x="84" y="150" textAnchor="middle" fontSize="92" fill="#702D3A" style={{ fontFamily: script }}>
        A
      </text>
      <text x="158" y="150" textAnchor="middle" fontSize="92" fill="#702D3A" style={{ fontFamily: script }}>
        S
      </text>
      {/* centre diamond */}
      <polygon points="120,110 130,122 120,134 110,122" fill="#B08A50" />
    </svg>
  );
}
