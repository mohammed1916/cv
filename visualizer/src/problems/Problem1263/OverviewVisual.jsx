export default function OverviewVisual() {
  const board = ['#####', '#.B.#', '#S.T#', '#####']
  return (
    <figure className="ov1263" aria-label="Push a box to a target cell; the player must stand behind the box to push it">
      <style>{`
        .ov1263 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1263 .board { display: grid; gap: 2px; font-family: ui-monospace, monospace; }
        .ov1263 .r { display: flex; gap: 2px; }
        .ov1263 .c { width: 22px; height: 22px; display: grid; place-items: center; border-radius: 3px; font-size: 12px; }
        .ov1263 .wall { background: var(--border); }
        .ov1263 .floor { background: var(--surface2); }
        .ov1263 .box { background: var(--primary); color: var(--surface2); animation: ov1263-push 3.6s ease-in-out infinite; }
        .ov1263 .tgt { border: 2px solid var(--primary); }
        .ov1263 .me { font-weight: 700; color: var(--primary); }
        @keyframes ov1263-push { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1263 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1263 .box { animation: none } }
      `}</style>
      <div className="board">{board.map((row, r) => (
        <div className="r" key={r}>{row.split('').map((ch, c) => (
          <span key={c} className={`c ${ch === '#' ? 'wall' : 'floor'}${ch === 'B' ? ' box' : ''}${ch === 'T' ? ' tgt' : ''}${ch === 'S' ? ' me' : ''}`}>{ch === '.' ? '' : ch}</span>
        ))}</div>
      ))}</div>
      <div className="note">the player walks around, then pushes the box one cell at a time toward the target T</div>
    </figure>
  )
}
