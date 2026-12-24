const steps = ["Day 1","Each day","Count"]

const css = `
.ov2327 { display: grid; gap: 10px; padding: 12px; color: var(--text); }
.ov2327 .ov2327-title { font-size: 0.9rem; color: var(--text-dim); }
.ov2327 .ov2327-track { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ov2327 .ov2327-chip { padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-size: 0.85rem; animation: ov2327-pulse 2.4s ease-in-out infinite; }
.ov2327 .ov2327-arrow { color: var(--text-dim); animation: ov2327-slide 2.4s ease-in-out infinite; }
.ov2327 .ov2327-badge { font-size: 1.6rem; animation: ov2327-bob 3s ease-in-out infinite; }
@keyframes ov2327-pulse { 0%, 100% { border-color: var(--border); } 40% { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent); } }
@keyframes ov2327-slide { 0%, 100% { opacity: 0.4; transform: translateX(0); } 50% { opacity: 1; transform: translateX(3px); } }
@keyframes ov2327-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@media (prefers-reduced-motion: reduce) { .ov2327 * { animation: none !important; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov2327" role="img" aria-label={`Number of People Aware of a Secret: ${steps.join(', then ')}`}>
      <style>{css}</style>
      <div className="ov2327-title">Number of People Aware of a Secret</div>
      <div className="ov2327-track">
        {steps.map((label, i) => (
          <span key={label} style={{ display: 'contents' }}>
            <span className="ov2327-chip" style={{ animationDelay: `${i * 0.6}s` }}>{label}</span>
            {i < steps.length - 1 && <span className="ov2327-arrow" style={{ animationDelay: `${i * 0.6 + 0.3}s` }}>→</span>}
          </span>
        ))}
      </div>
      <div className="ov2327-badge" aria-hidden="true">🧭</div>
    </div>
  )
}
