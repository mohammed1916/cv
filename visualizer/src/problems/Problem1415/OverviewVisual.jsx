export default function OverviewVisual() {
  return (
    <div className="ov1415" role="img" aria-label="Strings over three letters with no equal neighbours are listed in sorted order, and the k-th one is selected">
      <style>{`
        .ov1415 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1415 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1415 .pick { fill: var(--primary); opacity: .6; animation: ov1415-pick 4s ease-in-out infinite; }
        .ov1415 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1415 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1415-pick { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1415 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {['aba','abc','acb','bab'].map((s,i) => <g key={s}><rect className={i===2?'pick':'c'} x={14+i*76} y="20" width="66" height="34" rx="5" /><text x={47+i*76} y="37">{s}</text></g>)}
        <text className="cap" x="14" y="86">List in order, skip any with two equal neighbours, take the k-th.</text>
      </svg>
    </div>
  )
}
