export default function OverviewVisual() {
  const rows = 3
  const cols = 5
  return (
    <figure className="ov1240" aria-label="Tile a rectangle with the fewest squares by repeatedly cutting off the largest square">
      <style>{`
        .ov1240 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1240 .board { display: grid; grid-template-columns: repeat(${cols}, 24px); gap: 2px; }
        .ov1240 .t { height: 24px; border-radius: 3px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1240 .big { background: var(--primary); border-color: var(--primary); animation: ov1240-fill 4s ease-in-out infinite; }
        .ov1240 .big.b { animation-delay: .8s; }
        @keyframes ov1240-fill { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1240 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1240 .big { animation: none } }
      `}</style>
      <div className="board">{Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols); const c = i % cols
        const sq = (r < 3 && c < 3) ? 'big' : ''
        return <span key={i} className={`t ${sq}${c === 3 && r < 2 ? ' b' : ''}`} />
      })}</div>
      <div className="note">cut the largest square that fits, then repeat on the leftover rectangle</div>
    </figure>
  )
}
