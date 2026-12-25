export default function OverviewVisual() {
  return (
    <div className="ov1396" role="img" aria-label="Customers tap in at one station and out at another; the average trip time between stations is kept">
      <style>{`
        .ov1396 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1396 .st { fill: var(--surface2); stroke: var(--primary); }
        .ov1396 .trip { stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 8 6; fill: none; animation: ov1396-trip 4s linear infinite; }
        .ov1396 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1396 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1396-trip { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -28; } }
        @media (prefers-reduced-motion: reduce) { .ov1396 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        <rect className="st" x="14" y="40" width="80" height="34" rx="8" /><text x="54" y="57">Station A</text>
        <rect className="st" x="226" y="40" width="80" height="34" rx="8" /><text x="266" y="57">Station B</text>
        <path className="trip" d="M96 57 L224 57" />
        <text className="cap" x="14" y="104">Check in, check out, and average the times for each pair.</text>
      </svg>
    </div>
  )
}
