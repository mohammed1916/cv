export default function OverviewVisual() {
  const cells = Array.from({ length: 9 }, (_, i) => i)
  const path = [0, 4, 8]
  return (
    <figure className="ov1091" aria-label="Walk from the top-left to the bottom-right through open cells, moves in eight directions">
      <style>{`
        .ov1091 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1091 .grid { display: grid; grid-template-columns: repeat(3, 32px); gap: 4px; }
        .ov1091 .c { width: 32px; height: 32px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1091 .wall { background: repeating-linear-gradient(45deg, var(--border) 0 4px, transparent 4px 8px); }
        .ov1091 .on { border-color: var(--primary); animation: ov1091-step 3s steps(3) infinite; }
        .ov1091 .on:nth-child(5) { animation-delay: .6s; }
        .ov1091 .on:nth-child(9) { animation-delay: 1.2s; }
        @keyframes ov1091-step { 0%, 100% { background: var(--surface2) } 50% { background: var(--primary) } }
        .ov1091 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1091 .on { animation: none; background: var(--primary) } }
      `}</style>
      <div className="grid">{cells.map(i => <span key={i} className={`c${path.includes(i) ? ' on' : ''}${i === 1 || i === 6 ? ' wall' : ''}`} />)}</div>
      <div className="note">diagonal steps are allowed, so the route is the fewest moves through open cells</div>
    </figure>
  )
}
