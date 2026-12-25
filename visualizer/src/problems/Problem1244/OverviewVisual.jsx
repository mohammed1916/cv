export default function OverviewVisual() {
  const board = [['Ana', 40], ['Ben', 35], ['Cy', 25]]
  return (
    <figure className="ov1244" aria-label="A leaderboard: add points to players, reset them, and read the top K totals">
      <style>{`
        .ov1244 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1244 .r { display: grid; grid-template-columns: 24px 1fr 46px; gap: 8px; align-items: center; font-size: 13px; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1244 .r.gain { border-color: var(--primary); animation: ov1244-up 3.4s ease-in-out infinite; }
        @keyframes ov1244-up { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1244 .pts { text-align: right; font-variant-numeric: tabular-nums; }
        .ov1244 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1244 .r.gain { animation: none } }
      `}</style>
      {board.map(([n, p], i) => <div key={n} className={`r${i === 1 ? ' gain' : ''}`}><span>{i + 1}</span><span>{n}</span><span className="pts">{p}</span></div>)}
      <div className="note">add a score, then read the top K totals sorted from highest to lowest; a reset sets a player back to zero</div>
    </figure>
  )
}
