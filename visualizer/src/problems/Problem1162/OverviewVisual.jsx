export default function OverviewVisual() {
  const grid = [[1, 0, 0], [0, 0, 0], [0, 0, 1]]
  return (
    <figure className="ov1162" aria-label="Grow rings of distance from land cells and find the water cell reached last">
      <style>{`
        .ov1162 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1162 .grid { display: grid; grid-template-columns: repeat(3, 34px); gap: 4px; }
        .ov1162 .c { height: 34px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1162 .land { background: var(--primary); color: var(--surface2); }
        .ov1162 .ring { animation: ov1162-ring 4s ease-in-out infinite; }
        .ov1162 .ring.r2 { animation-delay: .8s; }
        @keyframes ov1162-ring { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        .ov1162 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1162 .ring { animation: none } }
      `}</style>
      <div className="grid">{grid.flatMap((row, r) => row.map((v, c) => (
        <span key={`${r}${c}`} className={`c${v === 1 ? ' land' : ''}${r === 1 && c === 1 ? ' ring r2' : ''}`}>{v}</span>
      )))}</div>
      <div className="note">land spreads outward one step at a time; the answer is the largest ring distance reached by water</div>
    </figure>
  )
}
