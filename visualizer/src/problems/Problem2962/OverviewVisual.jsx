export default function OverviewVisual() {
  const arr = [3, 9, 5, 9, 2, 9]
  const mx = Math.max(...arr)
  return (
    <div className="ov2962" role="img" aria-label="Count subarrays in which the largest value shows up at least k times">
      <style>{`
        .ov2962 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2962 .row { display: flex; gap: 6px; }
        .ov2962 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2962 .mx { color: var(--primary); border-color: var(--primary); font-weight: 700; animation: ov2962-pulse 3s ease-in-out infinite; }
        .ov2962 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2962-pulse { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        @media (prefers-reduced-motion: reduce) { .ov2962 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map((v, i) => <div key={i} className={`c ${v === mx ? 'mx' : ''}`}>{v}</div>)}
      </div>
      <div className="info">the array maximum is highlighted; count windows that hold it at least k times</div>
    </div>
  )
}
