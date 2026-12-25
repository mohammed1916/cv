export default function OverviewVisual() {
  const arr = [5, 1, 9, 2, 7, 3]
  const k = 2
  return (
    <div className="ov3013" role="img" aria-label="Split the array into subarrays whose starts fall within a window, minimising the total of their first values">
      <style>{`
        .ov3013 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3013 .row { display: flex; gap: 6px; position: relative; }
        .ov3013 .c { width: 28px; text-align: center; padding: 6px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3013 .start { color: var(--primary); font-weight: 700; border-color: var(--primary); animation: ov3013-p 3.4s ease-in-out infinite; }
        .ov3013 .win { position: absolute; top: -8px; height: 44px; border: 2px dashed #d97706; border-radius: 8px; animation: ov3013-w 5s ease-in-out infinite; }
        .ov3013 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3013-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @keyframes ov3013-w { 0% { left: 0; width: 88px } 50% { left: 66px; width: 88px } 100% { left: 0; width: 88px } }
        @media (prefers-reduced-motion: reduce) { .ov3013 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map((v, i) => <div key={i} className={`c ${i === 0 || i === 3 ? 'start' : ''}`}>{v}</div>)}
        <div className="win" aria-hidden="true" />
      </div>
      <div className="info">the next subarray must start within {k} positions of the last; minimise first values</div>
    </div>
  )
}
