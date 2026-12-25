export default function OverviewVisual() {
  return (
    <div className="ov1302" role="img" aria-label="A binary tree; the deepest level lights up and its values are added">
      <style>{`
        .ov1302 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1302 line { stroke: var(--border); stroke-width: 2; }
        .ov1302 circle { fill: var(--surface2); stroke: var(--border); }
        .ov1302 .deep circle { fill: var(--primary); stroke: var(--primary); animation: ov1302-deep 3.5s ease-in-out infinite; }
        .ov1302 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1302 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1302-deep { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1302 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 170">
        <line x1="160" y1="22" x2="100" y2="66" /><line x1="160" y1="22" x2="220" y2="66" />
        <line x1="100" y1="66" x2="60" y2="112" /><line x1="220" y1="66" x2="260" y2="112" />
        <circle cx="160" cy="22" r="13" /><text x="160" y="22">1</text>
        <circle cx="100" cy="66" r="13" /><text x="100" y="66">2</text>
        <circle cx="220" cy="66" r="13" /><text x="220" y="66">3</text>
        <g className="deep">
          <circle cx="60" cy="112" r="13" /><text x="60" y="112">4</text>
          <circle cx="260" cy="112" r="13" /><text x="260" y="112">5</text>
        </g>
        <text className="cap" x="20" y="152">Sum the values on the lowest level only.</text>
      </svg>
    </div>
  )
}
