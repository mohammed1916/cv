export default function OverviewVisual() {
  return (
    <div className="ov1412" role="img" aria-label="Students are listed with their scores in each exam; the students who are the lowest or highest in every exam they took are kept">
      <style>{`
        .ov1412 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1412 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1412 .quiet { fill: var(--primary); opacity: .6; animation: ov1412-q 4s ease-in-out infinite; }
        .ov1412 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1412 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1412-q { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1412 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        {[['Ann',[90,40,80]],['Bo',[50,70,60]],['Cy',[20,95,30]]].map(([n,s],r) => <g key={n}><text x="26" y={32+r*30}>{n}</text>{s.map((v,c) => <rect key={c} className={r===0?'quiet':'c'} x={60+c*70} y={18+r*30} width="60" height="22" rx="4" />)}</g>)}
        <text className="cap" x="14" y="110">Keep those who are the lowest or highest score in every exam.</text>
      </svg>
    </div>
  )
}
