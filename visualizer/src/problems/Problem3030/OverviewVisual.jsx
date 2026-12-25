export default function OverviewVisual() {
  const grid = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 1, 2, 3], [4, 5, 6, 7]]
  const avg = Math.floor(grid.slice(0, 3).flatMap(r => r.slice(0, 3)).reduce((a, b) => a + b, 0) / 9)
  return (
    <div className="ov3030" role="img" aria-label="Each 3 by 3 block is averaged and that average is written into the cells inside the block">
      <style>{`
        .ov3030 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3030 .g { display: grid; grid-template-columns: repeat(4, 34px); gap: 3px; }
        .ov3030 .c { height: 30px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3030 .blk { background: color-mix(in srgb, var(--primary) 18%, transparent); border-color: var(--primary); animation: ov3030-b 4s ease-in-out infinite; }
        .ov3030 .out { color: var(--primary); font-weight: 700; }
        .ov3030 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3030-b { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3030 * { animation: none !important } }
      `}</style>
      <div className="g">
        {grid.flat().map((v, i) => {
          const r = Math.floor(i / 4)
          const c = i % 4
          const inBlock = r < 3 && c < 3
          return <div key={i} className={`c ${inBlock ? 'blk' : ''}`}>{inBlock ? <span className="out">{avg}</span> : v}</div>
        })}
      </div>
      <div className="info">highlighted 3×3 block shows its rounded-down average; edge cells keep their values</div>
    </div>
  )
}
