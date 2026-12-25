export default function OverviewVisual() {
  return (
    <div className="ov1467" role="img" aria-label="Coloured balls are split between two boxes at random; the chance both boxes hold the same number of colours is found">
      <style>{`
        .ov1467 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1467 .box { fill: var(--surface2); stroke: var(--border); }
        .ov1467 .ball { fill: var(--primary); animation: ov1467-drop 4s ease-in infinite; }
        .ov1467 .b2 { fill: var(--text-dim); animation-delay: .8s; }
        .ov1467 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1467 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1467-drop { 0%,100% { opacity: .3; transform: translateY(0); } 50% { opacity: 1; transform: translateY(8px); } }
        @media (prefers-reduced-motion: reduce) { .ov1467 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="box" x="20" y="50" width="120" height="60" rx="8" /><text x="80" y="122">box 1</text>
        <rect className="box" x="180" y="50" width="120" height="60" rx="8" /><text x="240" y="122">box 2</text>
        <circle className="ball" cx="60" cy="30" r="8" /><circle className="ball b2" cx="100" cy="30" r="8" />
        <circle className="ball" cx="220" cy="30" r="8" /><circle className="ball b2" cx="260" cy="30" r="8" />
        <text className="cap" x="14" y="16">Chance both boxes hold the same count of distinct colours.</text>
      </svg>
    </div>
  )
}
