export default function OverviewVisual() {
  const pairs = [[4, 2], [1, 5], [3, 3]]
  return (
    <div className="ov3062" role="img" aria-label="Each round takes a pair of values from a linked list; the higher score wins the round, and the winner is decided by the totals">
      <style>{`
        .ov3062 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3062 .row { display: flex; gap: 6px; align-items: center; }
        .ov3062 .n { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 2px solid var(--border); font-weight: 700; }
        .ov3062 .arrow { color: var(--text-dim); }
        .ov3062 .win { border-color: var(--primary); color: var(--primary); animation: ov3062-w 3.2s ease-in-out infinite; }
        .ov3062 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3062-w { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        @media (prefers-reduced-motion: reduce) { .ov3062 * { animation: none !important } }
      `}</style>
      <div className="row">
        {pairs.map(([a, b], i) => [
          <span key={`a${i}`} className={`n ${a > b ? 'win' : ''}`}>{a}</span>,
          <span key={`s${i}`} className="arrow">vs</span>,
          <span key={`b${i}`} className={`n ${b > a ? 'win' : ''}`}>{b}</span>,
        ])}
      </div>
      <div className="info">compare each pair of nodes, then total the scores to name the winner</div>
    </div>
  )
}
