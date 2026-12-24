const steps = ["Root","Leaf","Combine","Result"]

const css = `
.ov2331 { display: grid; gap: 10px; padding: 12px; color: var(--text); }
.ov2331 .ov2331-title { font-size: 0.9rem; color: var(--text-dim); }
.ov2331 .ov2331-track { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ov2331 .ov2331-chip { padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-size: 0.85rem; animation: ov2331-pulse 2.4s ease-in-out infinite; }
.ov2331 .ov2331-arrow { color: var(--text-dim); animation: ov2331-slide 2.4s ease-in-out infinite; }
.ov2331 .ov2331-badge { font-size: 1.6rem; animation: ov2331-bob 3s ease-in-out infinite; }
@keyframes ov2331-pulse { 0%, 100% { border-color: var(--border); } 40% { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent); } }
@keyframes ov2331-slide { 0%, 100% { opacity: 0.4; transform: translateX(0); } 50% { opacity: 1; transform: translateX(3px); } }
@keyframes ov2331-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@media (prefers-reduced-motion: reduce) { .ov2331 * { animation: none !important; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov2331" role="img" aria-label={`Evaluate Boolean Binary Tree: ${steps.join(', then ')}`}>
      <style>{css}</style>
      <div className="ov2331-title">Evaluate Boolean Binary Tree</div>
      <div className="ov2331-track">
        {steps.map((label, i) => (
          <span key={label} style={{ display: 'contents' }}>
            <span className="ov2331-chip" style={{ animationDelay: `${i * 0.6}s` }}>{label}</span>
            {i < steps.length - 1 && <span className="ov2331-arrow" style={{ animationDelay: `${i * 0.6 + 0.3}s` }}>→</span>}
          </span>
        ))}
      </div>
      <div className="ov2331-badge" aria-hidden="true">🌳</div>
    </div>
  )
}
