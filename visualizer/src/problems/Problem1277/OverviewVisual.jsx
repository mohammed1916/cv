export default function OverviewVisual() {
  return (
    <div className="ov1277" role="img" aria-label="A grid of ones and zeros with squares of ones growing in size, each square counted">
      <style>{`
        .ov1277 svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; }
        .ov1277 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1277 .one { fill: var(--primary); opacity: .55; }
        .ov1277 .sq { fill: none; stroke: var(--primary); stroke-width: 2.5; animation: ov1277-grow 4.5s steps(3) infinite; }
        .ov1277 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1277-grow { 0% { transform: scale(1); } 33% { transform: scale(2); } 66%,100% { transform: scale(3); } }
        @media (prefers-reduced-motion: reduce) { .ov1277 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 190">
        {[0,1,2,3].flatMap(r => [0,1,2,3].map(c => <rect key={r+'-'+c} className={(r+c)%3===2?'c':'one'} x={20+c*40} y={10+r*36} width="36" height="32" rx="3" />))}
        <rect className="sq" x="20" y="10" width="36" height="32" />
        <text className="cap" x="20" y="182">Every all-ones square, of every size, counts once.</text>
      </svg>
    </div>
  )
}
