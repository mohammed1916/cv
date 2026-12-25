export default function OverviewVisual() {
  const left = [2, 5, 8]
  const right = [1, 4, 9]
  return (
    <figure className="ov1214" aria-label="Check whether one value from each search tree adds up to the target">
      <style>{`
        .ov1214 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1214 .trees { display: flex; gap: 24px; }
        .ov1214 .t { display: flex; gap: 4px; }
        .ov1214 .n { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1214 .pick { border-color: var(--primary); color: var(--primary); animation: ov1214-pick 3.6s ease-in-out infinite; }
        @keyframes ov1214-pick { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1214 .sum { font-size: 12px; color: var(--primary); }
        .ov1214 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1214 .pick { animation: none } }
      `}</style>
      <div className="trees">
        <div className="t">{left.map(v => <span key={v} className={`n${v === 5 ? ' pick' : ''}`}>{v}</span>)}</div>
        <div className="t">{right.map(v => <span key={v} className={`n${v === 4 ? ' pick' : ''}`}>{v}</span>)}</div>
      </div>
      <div className="sum">5 + 4 = 9 hits the target</div>
      <div className="note">flatten each tree in sorted order, then walk one list forward and the other backward with two pointers</div>
    </figure>
  )
}
