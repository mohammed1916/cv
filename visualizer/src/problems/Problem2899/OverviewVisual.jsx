export default function OverviewVisual() {
  const seq = ['7', '12', '-1', '-1', '3', '-1']
  return (
    <div className="ov2899" role="img" aria-label="A -1 step looks back at the integers seen before it">
      <style>{`
        .ov2899 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2899 .row { display: flex; gap: 6px; }
        .ov2899 .c { min-width: 38px; text-align: center; padding: 6px 4px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); }
        .ov2899 .back { color: #d97706; border-color: #d97706; font-weight: 700; animation: ov2899-pulse 3s ease-in-out infinite; }
        .ov2899 .look { color: var(--primary); animation: ov2899-glow 3s ease-in-out infinite; }
        .ov2899 .note { font-size: 11px; color: var(--text-dim); }
        @keyframes ov2899-pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.08) } }
        @keyframes ov2899-glow { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2899 * { animation: none !important } }
      `}</style>
      <div className="row">
        {seq.map((s, i) => <div key={i} className={`c ${s === '-1' ? 'back' : ''}`}>{s}</div>)}
      </div>
      <div className="row">
        <span className="look note">each -1 looks back at the list so far</span>
      </div>
    </div>
  )
}
