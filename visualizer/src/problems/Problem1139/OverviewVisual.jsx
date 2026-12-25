export default function OverviewVisual() {
  const grid = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]
  return (
    <figure className="ov1139" aria-label="Find the largest square whose border is made only of ones">
      <style>{`
        .ov1139 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1139 .grid { display: grid; grid-template-columns: repeat(3, 28px); gap: 3px; }
        .ov1139 .c { height: 28px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1139 .edge { border-color: var(--primary); color: var(--primary); animation: ov1139-trace 3.6s steps(4) infinite; }
        @keyframes ov1139-trace { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1139 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1139 .edge { animation: none } }
      `}</style>
      <div className="grid">{grid.flatMap((row, r) => row.map((v, c) => {
        const border = r === 0 || c === 0 || r === 2 || c === 2
        return <span key={`${r}${c}`} className={`c${border && v === 1 ? ' edge' : ''}`}>{v}</span>
      }))}</div>
      <div className="note">the square's inside can hold zeros; only its border must be all ones</div>
    </figure>
  )
}
