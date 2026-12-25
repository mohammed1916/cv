export default function OverviewVisual() {
  return (
    <div className="ov1455" role="img" aria-label="Words of a sentence are checked in order for a prefix; the position of the first match is reported">
      <style>{`
        .ov1455 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1455 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1455 .hit { fill: var(--primary); opacity: .6; animation: ov1455-hit 4s ease-in-out infinite; }
        .ov1455 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1455 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1455-hit { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1455 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {['sunny','day','is','bright'].map((w,i) => <g key={w}><rect className={i===1?'hit':'c'} x={14+i*76} y="20" width="68" height="34" rx="5" /><text x={48+i*76} y="37">{w}</text><text x={48+i*76} y="72">{i+1}</text></g>)}
        <text className="cap" x="14" y="98">Return the position of the first word starting with the prefix.</text>
      </svg>
    </div>
  )
}
