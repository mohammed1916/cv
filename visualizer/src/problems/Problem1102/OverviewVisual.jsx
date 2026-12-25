export default function OverviewVisual() {
  const grid = [[5, 4, 5], [1, 2, 6], [7, 4, 6]]
  const route = new Set(['0,0', '0,1', '1,1', '2,1', '2,2'])
  return (
    <figure className="ov1102" aria-label="Find a route whose smallest cell value is as large as possible">
      <style>{`
        .ov1102 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1102 .grid { display: grid; grid-template-columns: repeat(3, 36px); gap: 4px; }
        .ov1102 .c { height: 34px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 13px; }
        .ov1102 .r { border-color: var(--primary); animation: ov1102-run 3s ease-in-out infinite; }
        @keyframes ov1102-run { 0%, 100% { background: var(--surface2) } 50% { background: var(--primary); color: var(--surface2) } }
        .ov1102 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1102 .r { animation: none } }
      `}</style>
      <div className="grid">{grid.flatMap((row, r) => row.map((v, c) => <span key={`${r}-${c}`} className={`c${route.has(`${r},${c}`) ? ' r' : ''}`}>{v}</span>))}</div>
      <div className="note">the route's weakest cell sets its score; pick the path with the best weakest cell</div>
    </figure>
  )
}
