export default function OverviewVisual() {
  return (
    <div className="ov1387" role="img" aria-label="Integers are ranked by how many steps their Collatz path takes to reach one; ties go to the smaller number">
      <style>{`
        .ov1387 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1387 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1387 .path { fill: none; stroke: var(--primary); stroke-width: 2; stroke-dasharray: 220; stroke-dashoffset: 220; animation: ov1387-draw 5s linear infinite; }
        .ov1387 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1387 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1387-draw { 0% { stroke-dashoffset: 220; } 80%,100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1387 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <path className="path" d="M20 90 C60 20, 100 110, 140 40 S 220 100, 260 30" />
        {[6,3,10].map((v,i) => <g key={i}><rect className="c" x={14+i*100} y="100" width="70" height="22" rx="5" /><text x={49+i*100} y="111">{v}</text></g>)}
        <text className="cap" x="14" y="16">Count steps to reach 1; sort the range by that count.</text>
      </svg>
    </div>
  )
}
