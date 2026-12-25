export default function OverviewVisual() {
  return (
    <div className="ov1426" role="img" aria-label="Each value is checked for the value one larger in the list; matches are counted">
      <style>{`
        .ov1426 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1426 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1426 .hit { fill: var(--primary); opacity: .55; animation: ov1426-hit 4s ease-in-out infinite; }
        .ov1426 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1426 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1426-hit { 0%,100% { opacity: .2; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1426 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,2,4,3,5].map((v,i) => <g key={i}><rect className={[0,1,3,4].includes(i)?'hit':'c'} x={14+i*60} y="20" width="46" height="34" rx="5" /><text x={37+i*60} y="37">{v}</text></g>)}
        <text className="cap" x="14" y="86">Count the values whose value plus one is also present.</text>
      </svg>
    </div>
  )
}
