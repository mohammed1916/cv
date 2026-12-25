export default function OverviewVisual() {
  const prices = [2, 5, 3, 8]
  return (
    <div className="ov2907" role="img" aria-label="Three indices in strictly rising price order form a triplet scored by a profit rule">
      <style>{`
        .ov2907 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2907 .row { display: flex; gap: 14px; align-items: flex-end; height: 110px; }
        .ov2907 .bar { width: 34px; border-radius: 6px 6px 0 0; background: var(--surface2); border: 1px solid var(--border); display: flex; justify-content: center; align-items: flex-end; padding-bottom: 3px; }
        .ov2907 .hit { background: color-mix(in srgb, var(--primary) 30%, transparent); border-color: var(--primary); animation: ov2907-pick 4.5s ease-in-out infinite; }
        .ov2907 .h2 { animation-delay: 0.6s; }
        .ov2907 .h3 { animation-delay: 1.2s; }
        .ov2907 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2907-pick { 0%, 20% { opacity: 0.35 } 40%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2907 * { animation: none !important } }
      `}</style>
      <div className="row">
        {prices.map((p, i) => <div key={i} style={{ height: p * 12 }} className={`bar ${[0, 2, 3].includes(i) ? 'hit' : ''} ${i === 2 ? 'h2' : ''} ${i === 3 ? 'h3' : ''}`}>{p}</div>)}
      </div>
      <div className="info">pick i, j, k with prices strictly rising left to right</div>
    </div>
  )
}
