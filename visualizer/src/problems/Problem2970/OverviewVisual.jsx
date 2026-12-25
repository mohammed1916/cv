export default function OverviewVisual() {
  const arr = [1, 2, 10, 4, 5]
  const cut = [2, 2]
  return (
    <div className="ov2970" role="img" aria-label="Remove a contiguous block so the rest of the array is strictly increasing; count the blocks that work">
      <style>{`
        .ov2970 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2970 .row { display: flex; gap: 6px; }
        .ov2970 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2970 .gone { opacity: 0.3; text-decoration: line-through; animation: ov2970-gone 3.6s ease-in-out infinite; }
        .ov2970 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2970-gone { 0%, 100% { opacity: 0.25 } 50% { opacity: 0.6 } }
        @media (prefers-reduced-motion: reduce) { .ov2970 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map((v, i) => <div key={i} className={`c ${i >= cut[0] && i < cut[0] + cut[1] ? 'gone' : ''}`}>{v}</div>)}
      </div>
      <div className="info">removing the faded block leaves 1, 2, 5: strictly increasing</div>
    </div>
  )
}
