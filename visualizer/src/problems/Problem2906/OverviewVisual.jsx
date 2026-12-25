export default function OverviewVisual() {
  const grid = [[1, 2], [3, 4]]
  return (
    <div className="ov2906" role="img" aria-label="Each cell becomes the product of every other cell, built from prefix and suffix products">
      <style>{`
        .ov2906 { display: flex; gap: 22px; align-items: center; justify-content: center; flex-wrap: wrap; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2906 .g { display: grid; grid-template-columns: repeat(2, 42px); gap: 6px; }
        .ov2906 .c { height: 36px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2906 .out { color: var(--primary); font-weight: 700; animation: ov2906-swap 4s ease-in-out infinite; }
        .ov2906 .arr { color: var(--primary); font-size: 20px; }
        .ov2906 .note { font-size: 11px; color: var(--text-dim); max-width: 120px; }
        @keyframes ov2906-swap { 0%, 30% { opacity: 0.25 } 55%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2906 * { animation: none !important } }
      `}</style>
      <div className="g">
        {grid.flat().map((v, i) => <div key={i} className="c">{v}</div>)}
      </div>
      <div className="arr" aria-hidden="true">→</div>
      <div className="g">
        {grid.flat().map((v, i) => <div key={i} className="c out">{grid.flat().reduce((a, b, j) => (j === i ? a : a * b), 1)}</div>)}
      </div>
      <div className="note">product of all other cells, mod a number</div>
    </div>
  )
}
