export default function OverviewVisual() {
  return (
    <div className="ov1339" role="img" aria-label="Cutting one edge of a tree splits it into two sums; the product of the two sums is maximised">
      <style>{`
        .ov1339 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1339 line { stroke: var(--border); stroke-width: 2; }
        .ov1339 .cut { stroke: var(--primary); stroke-width: 3; stroke-dasharray: 6 4; animation: ov1339-dash 3s linear infinite; }
        .ov1339 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1339 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1339 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1339-dash { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -20; } }
        @media (prefers-reduced-motion: reduce) { .ov1339 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <line x1="160" y1="22" x2="90" y2="70" /><line x1="160" y1="22" x2="230" y2="70" />
        <line className="cut" x1="90" y1="70" x2="60" y2="120" />
        <line x1="90" y1="70" x2="120" y2="120" />
        <circle cx="160" cy="22" r="13" /><text x="160" y="22">3</text>
        <circle cx="90" cy="70" r="13" /><text x="90" y="70">2</text>
        <circle cx="230" cy="70" r="13" /><text x="230" y="70">4</text>
        <circle cx="60" cy="120" r="13" /><text x="60" y="120">1</text>
        <circle cx="120" cy="120" r="13" /><text x="120" y="120">5</text>
        <text className="cap" x="10" y="146">Cut one edge; the two halves have sums; maximise their product.</text>
      </svg>
    </div>
  )
}
