export default function OverviewVisual() {
  const hops = [[1, 2], [2, 1], [1, -2]]
  return (
    <figure className="ov1197" aria-label="Reach a target square with the fewest knight moves on an endless board">
      <style>{`
        .ov1197 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1197 .board { display: grid; grid-template-columns: repeat(5, 28px); gap: 2px; }
        .ov1197 .c { height: 28px; display: grid; place-items: center; background: var(--surface2); border: 1px solid var(--border); border-radius: 3px; font-size: 10px; }
        .ov1197 .k { background: var(--primary); color: var(--surface2); animation: ov1197-hop 4s steps(4) infinite; }
        .ov1197 .t { border: 2px solid var(--primary); }
        @keyframes ov1197-hop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1197 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1197 .k { animation: none } }
      `}</style>
      <div className="board">{Array.from({ length: 15 }, (_, i) => (
        <span key={i} className={`c${i === 0 ? ' k' : ''}${i === 14 ? ' t' : ''}`}>{i === 0 ? 'K' : ''}</span>
      ))}</div>
      <div className="note">each knight jump is an L-shape; the answer is the fewest jumps, using symmetry to fold the board</div>
      <div className="note">sample jumps: {hops.map(([a, b]) => `(${a},${b})`).join(' ')}</div>
    </figure>
  )
}
