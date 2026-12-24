const steps = ["First row","Cell"]

const css = `
.ov2304 { display: grid; gap: 10px; padding: 12px; color: var(--text); }
.ov2304 .ov2304-title { font-size: 0.9rem; color: var(--text-dim); }
.ov2304 .ov2304-track { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ov2304 .ov2304-chip { padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-size: 0.85rem; animation: ov2304-pulse 2.4s ease-in-out infinite; }
.ov2304 .ov2304-arrow { color: var(--text-dim); animation: ov2304-slide 2.4s ease-in-out infinite; }
.ov2304 .ov2304-badge { font-size: 1.6rem; animation: ov2304-bob 3s ease-in-out infinite; }
@keyframes ov2304-pulse { 0%, 100% { border-color: var(--border); } 40% { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent); } }
@keyframes ov2304-slide { 0%, 100% { opacity: 0.4; transform: translateX(0); } 50% { opacity: 1; transform: translateX(3px); } }
@keyframes ov2304-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@media (prefers-reduced-motion: reduce) { .ov2304 * { animation: none !important; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov2304" role="img" aria-label={`Minimum Path Cost in a Grid: ${steps.join(', then ')}`}>
      <style>{css}</style>
      <div className="ov2304-title">Minimum Path Cost in a Grid</div>
      <div className="ov2304-track">
        {steps.map((label, i) => (
          <span key={label} style={{ display: 'contents' }}>
            <span className="ov2304-chip" style={{ animationDelay: `${i * 0.6}s` }}>{label}</span>
            {i < steps.length - 1 && <span className="ov2304-arrow" style={{ animationDelay: `${i * 0.6 + 0.3}s` }}>→</span>}
          </span>
        ))}
      </div>
      <div className="ov2304-badge" aria-hidden="true">🕸️</div>
    </div>
  )
}
