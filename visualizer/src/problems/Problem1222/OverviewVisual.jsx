export default function OverviewVisual() {
  const size = 5
  const king = [2, 2]
  const queens = [[0, 2], [2, 4], [4, 4]]
  const isQueen = (r, c) => queens.some(([qr, qc]) => qr === r && qc === c)
  return (
    <figure className="ov1222" aria-label="Find the queens that can reach the king along a row, column or diagonal">
      <style>{`
        .ov1222 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1222 .board { display: grid; grid-template-columns: repeat(5, 26px); gap: 2px; }
        .ov1222 .sq { height: 26px; display: grid; place-items: center; font-size: 13px; background: var(--surface2); border-radius: 2px; }
        .ov1222 .sq.dark { background: var(--border); }
        .ov1222 .king { color: var(--primary); font-weight: 700; }
        .ov1222 .q { color: var(--text); animation: ov1222-glow 3.6s ease-in-out infinite; }
        .ov1222 .q.b { animation-delay: 1.2s; }
        @keyframes ov1222-glow { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1222 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1222 .q { animation: none } }
      `}</style>
      <div className="board">{Array.from({ length: size * size }, (_, i) => {
        const r = Math.floor(i / size); const c = i % size
        const k = king[0] === r && king[1] === c
        const q = isQueen(r, c)
        const cls = `sq${(r + c) % 2 ? ' dark' : ''}${k ? ' king' : ''}${q ? ' q' : ''}${q && r === 4 && c === 4 ? ' b' : ''}`
        return <span key={i} className={cls}>{k ? 'K' : q ? 'Q' : ''}</span>
      })}</div>
      <div className="note">a queen attacks the king if the path between them is clear and lies on a row, column or diagonal</div>
    </figure>
  )
}
