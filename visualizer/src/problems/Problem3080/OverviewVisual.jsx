export default function OverviewVisual() {
  const arr = [1, 2, 2, 3]
  const queries = [[1, 1], [0, 0]]
  return (
    <div className="ov3080" role="img" aria-label="Mark an index, then mark the smallest unmarked values, and report the sum of the unmarked values after each query">
      <style>{`
        .ov3080 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3080 .row { display: flex; gap: 6px; }
        .ov3080 .c { width: 36px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3080 .mk { opacity: 0.3; text-decoration: line-through; animation: ov3080-m 4s ease-in-out infinite; }
        .ov3080 .hit { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov3080 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3080-m { 0%, 100% { opacity: 0.3 } 50% { opacity: 0.7 } }
        @media (prefers-reduced-motion: reduce) { .ov3080 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map((v, i) => <div key={i} className={`c ${i === queries[0][0] ? 'hit' : ''} ${i === queries[1][0] ? 'mk' : ''}`}>{v}</div>)}
      </div>
      <div className="info">each query marks an index, then the smallest unmarked values; report the unmarked sum</div>
    </div>
  )
}
