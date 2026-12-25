export default function OverviewVisual() {
  const vals = [1, 2, 3, 4, 5]
  const segs = [[0, 1], [3, 4]]
  return (
    <div className="ov3077" role="img" aria-label="Choose k disjoint subarrays; each one scores with a weight that alternates in sign by its rank">
      <style>{`
        .ov3077 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3077 .row { display: flex; gap: 6px; }
        .ov3077 .c { width: 32px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3077 .seg { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3077-s 3.6s ease-in-out infinite; }
        .ov3077 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3077-s { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3077 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => {
          const on = segs.some(([a, b]) => i >= a && i <= b)
          return <div key={i} className={`c ${on ? 'seg' : ''}`}>{v}</div>
        })}
      </div>
      <div className="info">disjoint blocks, alternating weight signs by rank; maximise the total strength</div>
    </div>
  )
}
