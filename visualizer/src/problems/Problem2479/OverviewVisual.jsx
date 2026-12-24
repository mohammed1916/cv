const steps = ["Read input","Apply the rule","Report answer"]

const css = `
.ov2479 { display: grid; gap: 10px; padding: 12px; color: var(--text); }
.ov2479 .ov2479-title { font-size: 0.9rem; color: var(--text-dim); }
.ov2479 .ov2479-track { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ov2479 .ov2479-chip { padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-size: 0.85rem; animation: ov2479-pulse 2.4s ease-in-out infinite; }
.ov2479 .ov2479-arrow { color: var(--text-dim); animation: ov2479-slide 2.4s ease-in-out infinite; }
.ov2479 .ov2479-badge { font-size: 1.6rem; animation: ov2479-bob 3s ease-in-out infinite; }
@keyframes ov2479-pulse { 0%, 100% { border-color: var(--border); } 40% { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent); } }
@keyframes ov2479-slide { 0%, 100% { opacity: 0.4; transform: translateX(0); } 50% { opacity: 1; transform: translateX(3px); } }
@keyframes ov2479-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@media (prefers-reduced-motion: reduce) { .ov2479 * { animation: none !important; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov2479" role="img" aria-label={`Problem 2479: ${steps.join(', then ')}`}>
      <style>{css}</style>
      <div className="ov2479-title">Problem 2479</div>
      <div className="ov2479-track">
        {steps.map((label, i) => (
          <span key={label} style={{ display: 'contents' }}>
            <span className="ov2479-chip" style={{ animationDelay: `${i * 0.6}s` }}>{label}</span>
            {i < steps.length - 1 && <span className="ov2479-arrow" style={{ animationDelay: `${i * 0.6 + 0.3}s` }}>→</span>}
          </span>
        ))}
      </div>
      <div className="ov2479-badge" aria-hidden="true">🌳</div>
    </div>
  )
}
