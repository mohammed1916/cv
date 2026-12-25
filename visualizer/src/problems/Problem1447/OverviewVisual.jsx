export default function OverviewVisual() {
  return (
    <div className="ov1447" role="img" aria-label="Fractions over a denominator grid are listed; only those whose top and bottom share no factor are kept">
      <style>{`
        .ov1447 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1447 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1447 .keep { fill: var(--primary); opacity: .55; animation: ov1447-keep 4.5s ease-in-out infinite; }
        .ov1447 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1447 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1447-keep { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1447 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {['1/3','2/3','2/4','3/4','3/5'].map((f,i) => <g key={f}><rect className={['2/4','2/3'].includes(f)?'c':'keep'} x={14+i*60} y="20" width="50" height="34" rx="5" /><text x={39+i*60} y="37">{f}</text></g>)}
        <text className="cap" x="14" y="86">Keep fractions whose top and bottom share no common factor.</text>
      </svg>
    </div>
  )
}
