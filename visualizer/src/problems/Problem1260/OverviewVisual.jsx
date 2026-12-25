export default function OverviewVisual() {
  const grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
  const shift = 1
  const flat = grid.flat()
  const shifted = flat.map((_, i) => flat[(i - shift + flat.length) % flat.length])
  return (
    <figure className="ov1260" aria-label="Shift every value of a grid forward by a number of steps in row-major order, wrapping around">
      <style>{`
        .ov1260 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1260 .grid { display: grid; grid-template-columns: repeat(3, 34px); gap: 4px; }
        .ov1260 .c { height: 32px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1260 .moved { border-color: var(--primary); color: var(--primary); animation: ov1260-slide 3.6s ease-in-out infinite; }
        @keyframes ov1260-slide { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1260 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1260 .moved { animation: none } }
      `}</style>
      <div className="grid">{shifted.map((v, i) => <span key={i} className={`c${v !== flat[i] ? ' moved' : ''}`}>{v}</span>)}</div>
      <div className="note">read the grid as one row, move each value {shift} place forward, and wrap the last one to the front</div>
    </figure>
  )
}
