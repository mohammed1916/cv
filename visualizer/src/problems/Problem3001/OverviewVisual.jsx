export default function OverviewVisual() {
  const size = 5
  const piece = { '0,0': 'R', '0,4': 'Q', '2,2': 'B' }
  return (
    <div className="ov3001" role="img" aria-label="Count the fewest moves for a rook or bishop to capture the queen, with blockers in the way">
      <style>{`
        .ov3001 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3001 .board { display: grid; grid-template-columns: repeat(5, 26px); gap: 0; border: 2px solid var(--border); }
        .ov3001 .sq { width: 26px; height: 26px; display: grid; place-items: center; font-weight: 700; }
        .ov3001 .light { background: var(--surface2); }
        .ov3001 .dark { background: color-mix(in srgb, var(--border) 60%, transparent); }
        .ov3001 .q { color: #dc2626; }
        .ov3001 .p { color: var(--primary); animation: ov3001-p 3s ease-in-out infinite; }
        .ov3001 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3001-p { 0%, 100% { transform: translate(0,0) } 50% { transform: translate(2px,-2px) } }
        @media (prefers-reduced-motion: reduce) { .ov3001 * { animation: none !important } }
      `}</style>
      <div className="board">
        {Array.from({ length: size * size }, (_, k) => {
          const r = Math.floor(k / size)
          const c = k % size
          const p = piece[`${r},${c}`]
          const cls = (r + c) % 2 === 0 ? 'light' : 'dark'
          return <div key={k} className={`sq ${cls} ${p === 'Q' ? 'q' : ''} ${p === 'R' || p === 'B' ? 'p' : ''}`}>{p ?? ''}</div>
        })}
      </div>
      <div className="info">R rook, B bishop, Q queen: count the fewest moves to take the queen</div>
    </div>
  )
}
