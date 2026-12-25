export default function OverviewVisual() {
  return (
    <div className="ov1280" role="img" aria-label="Students by subject: each exam attended adds one to a count in its cell">
      <style>{`
        .ov1280 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1280 .cell { fill: var(--surface2); stroke: var(--border); }
        .ov1280 .tick { fill: var(--primary); animation: ov1280-tick 4s steps(1) infinite; opacity: 0; }
        .ov1280 text { fill: var(--text-dim); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1280 .num { fill: var(--text); font-size: 12px; }
        @keyframes ov1280-tick { 0%,20% { opacity: 0; } 25%,100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1280 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        <text x="70" y="14">Math</text><text x="150" y="14">Art</text><text x="230" y="14">Code</text>
        {['A','B','C'].map((s, r) => (
          <g key={s}>
            <text x="30" y={44 + r*36}>{s}</text>
            {[0,1,2].map(c => <rect key={c} className="cell" x={55+c*80} y={30+r*36} width="60" height="28" rx="4" />)}
          </g>
        ))}
        <rect className="tick" x="60" y="34" width="50" height="20" rx="3" opacity=".35" />
        <text className="num" x="85" y="44">2</text>
        <text className="num" x="165" y="80">1</text>
        <text x="160" y="140">Count each student's exams per subject, even when zero.</text>
      </svg>
    </div>
  )
}
