export default function OverviewVisual() {
  return (
    <div className="ov1369" role="img" aria-label="For each user, activity rows are ordered by time and the second most recent one is kept">
      <style>{`
        .ov1369 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1369 .r { fill: var(--surface2); stroke: var(--border); }
        .ov1369 .sec { fill: var(--primary); opacity: .6; animation: ov1369-hi 4s ease-in-out infinite; }
        .ov1369 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1369 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1369-hi { 0%,100% { opacity: .3; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1369 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {[['t=9','latest'],['t=7','second'],['t=3','older']].map(([t,l],i) => <g key={t}><rect className={i===1?'sec':'r'} x="14" y={12+i*32} width="200" height="26" rx="5" /><text x="24" y={25+i*32}>{t}  {l}</text></g>)}
        <text className="cap" x="14" y="110">Each user: the second most recent entry, or nothing if only one.</text>
      </svg>
    </div>
  )
}
