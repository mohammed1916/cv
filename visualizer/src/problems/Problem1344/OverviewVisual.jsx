export default function OverviewVisual() {
  return (
    <div className="ov1344" role="img" aria-label="A clock face with hour and minute hands; the smaller angle between them is measured">
      <style>{`
        .ov1344 svg { width: 100%; max-width: 260px; height: auto; display: block; margin: 0 auto; }
        .ov1344 .face { fill: var(--surface2); stroke: var(--border); stroke-width: 2; }
        .ov1344 .hour { stroke: var(--text); stroke-width: 4; stroke-linecap: round; transform-origin: 100px 100px; animation: ov1344-h 8s linear infinite; }
        .ov1344 .min { stroke: var(--primary); stroke-width: 3; stroke-linecap: round; transform-origin: 100px 100px; animation: ov1344-m 8s linear infinite; }
        .ov1344 .arc { fill: var(--primary); opacity: .2; }
        .ov1344 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: middle; }
        @keyframes ov1344-h { from { transform: rotate(0deg); } to { transform: rotate(30deg); } }
        @keyframes ov1344-m { from { transform: rotate(0deg); } to { transform: rotate(180deg); } }
        @media (prefers-reduced-motion: reduce) { .ov1344 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 200 220">
        <circle className="face" cx="100" cy="100" r="80" />
        <line className="hour" x1="100" y1="100" x2="100" y2="50" />
        <line className="min" x1="100" y1="100" x2="100" y2="30" />
        <text className="cap" x="100" y="206">Angle between hour and minute hands: the smaller one.</text>
      </svg>
    </div>
  )
}
