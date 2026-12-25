export default function OverviewVisual() {
  const orders = [['2018', 'U1'], ['2019', 'U1'], ['2019', 'U2'], ['2020', 'U2']]
  return (
    <figure className="ov1158" aria-label="Filter orders to one year, then count them for each user, keeping users with none">
      <style>{`
        .ov1158 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1158 .row { display: grid; grid-template-columns: 70px 70px; gap: 8px; font-size: 12px; }
        .ov1158 .cell { padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1158 .keep .cell { border-color: var(--primary); color: var(--primary); animation: ov1158-keep 3.4s ease-in-out infinite; }
        @keyframes ov1158-keep { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1158 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1158 .keep .cell { animation: none } }
      `}</style>
      {orders.map(([y, u], i) => <div className={`row${y === '2019' ? ' keep' : ''}`} key={i}><span className="cell">{y}</span><span className="cell">{u}</span></div>)}
      <div className="note">only the highlighted rows fall in the year; count them for each user</div>
    </figure>
  )
}
