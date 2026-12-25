export default function OverviewVisual() {
  return (
    <div className="ov1358" role="img" aria-label="A window over a string grows until it contains a, b and c, then every longer window ending there also counts">
      <style>{`
        .ov1358 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1358 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1358 .win { fill: var(--primary); opacity: .2; stroke: var(--primary); stroke-width: 2; animation: ov1358-grow 5s steps(4) infinite; }
        .ov1358 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1358 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1358-grow { 0% { width: 36px; } 100% { width: 180px; } }
        @media (prefers-reduced-motion: reduce) { .ov1358 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'cabbca'.split('').map((ch,i) => <g key={i}><rect className="c" x={12+i*46} y="30" width="38" height="30" rx="4" /><text x={31+i*46} y="45">{ch}</text></g>)}
        <rect className="win" x="12" y="24" width="120" height="42" rx="5" />
        <text className="cap" x="12" y="96">Count substrings that contain all three letters.</text>
      </svg>
    </div>
  )
}
