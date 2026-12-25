export default function OverviewVisual() {
  return (
    <div className="ov1297" role="img" aria-label="A window slides over a word; the same short piece appears several times and its count is kept">
      <style>{`
        .ov1297 svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
        .ov1297 .ch { fill: var(--surface2); stroke: var(--border); }
        .ov1297 .win { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1297-slide 6s steps(5) infinite; }
        .ov1297 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1297 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1297-slide { 0% { transform: translateX(0); } 100% { transform: translateX(160px); } }
        @media (prefers-reduced-motion: reduce) { .ov1297 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'abcabcab'.split('').map((ch, i) => <g key={i}><rect className="ch" x={12+i*36} y="22" width="30" height="30" rx="4" /><text x={27+i*36} y="37">{ch}</text></g>)}
        <rect className="win" x="8" y="18" width="70" height="38" rx="5" />
        <text className="cap" x="12" y="88">Count pieces that repeat, within size and distinct-letter limits.</text>
      </svg>
    </div>
  )
}
