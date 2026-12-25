export default function OverviewVisual() {
  return (
    <div className="ov1341" role="img" aria-label="User ratings are counted to find the most active user; movie averages for February pick the best one">
      <style>{`
        .ov1341 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1341 .card { fill: var(--surface2); stroke: var(--border); }
        .ov1341 .best { fill: var(--primary); opacity: .5; animation: ov1341-best 4s ease-in-out infinite; }
        .ov1341 text { fill: var(--text); font-size: 11px; dominant-baseline: middle; }
        .ov1341 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1341-best { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1341 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="card" x="12" y="14" width="140" height="44" rx="6" /><text x="24" y="36">most ratings: user</text>
        <rect className="best" x="168" y="14" width="140" height="44" rx="6" /><text x="180" y="36">best movie in Feb</text>
        <rect className="card" x="12" y="70" width="296" height="30" rx="6" /><text x="24" y="85">ties: pick alphabetically smallest name</text>
        <text className="cap" x="12" y="120">Count ratings per user, average per movie for the month.</text>
      </svg>
    </div>
  )
}
