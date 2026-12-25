export default function OverviewVisual() {
  return (
    <div className="ov1273" role="img" aria-label="A small tree where nodes whose subtree sums to zero fade away">
      <style>{`
        .ov1273 svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
        .ov1273 line { stroke: var(--border); stroke-width: 2; }
        .ov1273 circle { fill: var(--surface2); stroke: var(--primary); stroke-width: 1.5; }
        .ov1273 .gone { animation: ov1273-fade 3.6s ease-in-out infinite; }
        .ov1273 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1273 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1273-fade { 0%,30% { opacity: 1; } 60%,100% { opacity: .15; } }
        @media (prefers-reduced-motion: reduce) { .ov1273 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line x1="160" y1="22" x2="90" y2="70" />
        <line x1="160" y1="22" x2="230" y2="70" />
        <line x1="90" y1="70" x2="60" y2="120" />
        <line x1="90" y1="70" x2="120" y2="120" />
        <circle cx="160" cy="22" r="14" />
        <text x="160" y="22">4</text>
        <g className="gone"><circle cx="90" cy="70" r="14" /><text x="90" y="70">-4</text></g>
        <circle cx="230" cy="70" r="14" />
        <text x="230" y="70">4</text>
        <circle cx="60" cy="120" r="14" /><text x="60" y="120">2</text>
        <circle cx="120" cy="120" r="14" /><text x="120" y="120">-2</text>
        <text className="cap" x="10" y="146">A node goes if the values under it add to zero.</text>
      </svg>
    </div>
  )
}
