export default function OverviewVisual() {
  return (
    <div className="ov1462" role="img" aria-label="A graph of course prerequisites; each query asks whether one course is reached from another through the arrows">
      <style>{`
        .ov1462 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1462 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1462 .path { stroke: var(--primary); stroke-width: 2.5; stroke-dasharray: 6 4; animation: ov1462-flow 4s linear infinite; }
        .ov1462 line { stroke: var(--border); stroke-width: 2; }
        .ov1462 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1462 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1462-flow { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -20; } }
        @media (prefers-reduced-motion: reduce) { .ov1462 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        <line x1="70" y1="30" x2="150" y2="30" /><line className="path" x1="150" y1="30" x2="230" y2="80" />
        <rect className="c" x="14" y="16" width="62" height="28" rx="5" /><text x="45" y="30">A</text>
        <rect className="c" x="110" y="16" width="62" height="28" rx="5" /><text x="141" y="30">B</text>
        <rect className="c" x="200" y="66" width="62" height="28" rx="5" /><text x="231" y="80">C</text>
        <text className="cap" x="14" y="112">Query: is A a prerequisite (directly or not) of C?</text>
      </svg>
    </div>
  )
}
