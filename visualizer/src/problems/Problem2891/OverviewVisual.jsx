export default function OverviewVisual() {
  const steps = ['filter: weight > limit', 'sort: heaviest first', 'select: name']
  return (
    <div className="ov2891" role="img" aria-label="Rows pass through filter, sort and select steps in a chain">
      <style>{`
        .ov2891 { position: relative; display: flex; gap: 10px; align-items: center; justify-content: center; flex-wrap: wrap; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2891 .step { padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); }
        .ov2891 .ball { position: absolute; left: 8px; bottom: -4px; width: 12px; height: 12px; border-radius: 50%; background: var(--primary); animation: ov2891-go 3s linear infinite; }
        .ov2891 .track { position: relative; width: 100%; }
        .ov2891 .lane { display: flex; align-items: center; gap: 8px; }
        .ov2891 .arr { color: var(--text-dim); }
        @keyframes ov2891-go { 0% { transform: translateX(0); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { transform: translateX(560px); opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .ov2891 * { animation: none !important } }
      `}</style>
      {steps.map((s, i) => (
        <div key={s} className="lane">
          <div className="step">{s}</div>
          {i < steps.length - 1 && <span className="arr" aria-hidden="true">→</span>}
        </div>
      ))}
      <div className="ball" aria-hidden="true" />
    </div>
  )
}
