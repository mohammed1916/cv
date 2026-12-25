export default function OverviewVisual() {
  return (
    <div className="ov1288" role="img" aria-label="Intervals on a line; a long interval covers shorter ones inside it, which are not counted">
      <style>{`
        .ov1288 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1288 .iv { fill: var(--primary); opacity: .55; }
        .ov1288 .cov { fill: none; stroke: var(--text-dim); stroke-dasharray: 3 3; animation: ov1288-blink 3s ease-in-out infinite; }
        .ov1288 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1288-blink { 0%,100% { opacity: .2; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1288 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="iv" x="20" y="20" width="280" height="14" rx="4" />
        <rect className="iv" x="60" y="44" width="90" height="14" rx="4" />
        <rect className="iv" x="170" y="44" width="70" height="14" rx="4" />
        <rect className="iv" x="40" y="68" width="200" height="14" rx="4" />
        <rect className="cov" x="60" y="42" width="90" height="18" rx="4" />
        <text className="cap" x="20" y="110">Dashed boxes sit inside a bigger interval: they are covered.</text>
        <text className="cap" x="20" y="124">Count the intervals that are not covered.</text>
      </svg>
    </div>
  )
}
