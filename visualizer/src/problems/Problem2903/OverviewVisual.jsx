export default function OverviewVisual() {
  const vals = [4, 9, 2, 8, 5]
  return (
    <div className="ov2903" role="img" aria-label="Two markers slide until their index gap and value gap both meet the thresholds">
      <style>{`
        .ov2903 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2903 .row { display: flex; gap: 6px; }
        .ov2903 .c { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-weight: 600; }
        .ov2903 .i { animation: ov2903-i 4.4s ease-in-out infinite; border-color: var(--primary); color: var(--primary); }
        .ov2903 .j { animation: ov2903-j 4.4s ease-in-out infinite; border-color: #d97706; color: #d97706; }
        .ov2903 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2903-i { 0%, 100% { box-shadow: none } 40% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 40%, transparent) } }
        @keyframes ov2903-j { 0%, 100% { box-shadow: none } 60% { box-shadow: 0 0 0 3px rgba(217,119,6,0.4) } }
        @media (prefers-reduced-motion: reduce) { .ov2903 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} className={`c ${i === 0 ? 'i' : ''} ${i === 3 ? 'j' : ''}`}>{v}</div>)}
      </div>
      <div className="info">index gap and value gap must both pass their thresholds</div>
    </div>
  )
}
