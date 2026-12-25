export default function OverviewVisual() {
  const grid = [['1', '3', '7'], ['9', '3', '2'], ['5', '3', '1']]
  return (
    <div className="ov3044" role="img" aria-label="Read numbers along straight lines through a digit grid, then pick the prime that appears most often">
      <style>{`
        .ov3044 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov3044 .g { display: grid; grid-template-columns: repeat(3, 28px); gap: 4px; }
        .ov3044 .c { height: 28px; display: grid; place-items: center; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3044 .line { color: var(--primary); font-weight: 700; animation: ov3044-p 3.4s ease-in-out infinite; }
        .ov3044 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3044-p { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3044 * { animation: none !important } }
      `}</style>
      <div className="g">
        {grid.flat().map((v, i) => {
          const r = Math.floor(i / 3)
          const c = i % 3
          const onDiag = r === c
          return <div key={i} className={`c ${onDiag ? 'line' : ''}`}>{v}</div>
        })}
      </div>
      <div className="info">a straight line of digits reads as one number; the main diagonal is shown</div>
      <div style={{ color: 'var(--text-dim)', fontSize: 11 }}>every straight direction from each cell is read</div>
    </div>
  )
}
