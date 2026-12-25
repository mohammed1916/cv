export default function OverviewVisual() {
  const rows = [[1, 2, 3], [4, 5, 6]]
  return (
    <div className="ov2946" role="img" aria-label="Even rows shift left and odd rows shift right; the matrix matches if it returns to itself">
      <style>{`
        .ov2946 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2946 .row { display: flex; gap: 6px; align-items: center; }
        .ov2946 .c { width: 30px; text-align: center; padding: 5px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2946 .l { animation: ov2946-left 3.6s ease-in-out infinite; }
        .ov2946 .r2 { animation: ov2946-right 3.6s ease-in-out infinite; }
        .ov2946 .dir { font-size: 11px; color: var(--primary); width: 30px; }
        .ov2946 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2946-left { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(-10px) } }
        @keyframes ov2946-right { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(10px) } }
        @media (prefers-reduced-motion: reduce) { .ov2946 * { animation: none !important } }
      `}</style>
      {rows.map((r, i) => (
        <div key={i} className="row">
          <span className="dir">{i % 2 === 0 ? '← even' : '→ odd'}</span>
          {r.map((v, j) => <div key={j} className={`c ${i % 2 === 0 ? 'l' : 'r2'}`}>{v}</div>)}
        </div>
      ))}
      <div className="info">shift k times and compare with the original</div>
    </div>
  )
}
