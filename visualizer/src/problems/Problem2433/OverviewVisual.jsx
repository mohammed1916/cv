const steps = ["Start","Restore"]

const css = `
.ov2433 { display: grid; gap: 10px; padding: 12px; color: var(--text); }
.ov2433 .ov2433-title { font-size: 0.9rem; color: var(--text-dim); }
.ov2433 .ov2433-track { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ov2433 .ov2433-chip { padding: 6px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface2); font-size: 0.85rem; animation: ov2433-pulse 2.4s ease-in-out infinite; }
.ov2433 .ov2433-arrow { color: var(--text-dim); animation: ov2433-slide 2.4s ease-in-out infinite; }
.ov2433 .ov2433-badge { font-size: 1.6rem; animation: ov2433-bob 3s ease-in-out infinite; }
@keyframes ov2433-pulse { 0%, 100% { border-color: var(--border); } 40% { border-color: var(--primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 25%, transparent); } }
@keyframes ov2433-slide { 0%, 100% { opacity: 0.4; transform: translateX(0); } 50% { opacity: 1; transform: translateX(3px); } }
@keyframes ov2433-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
@media (prefers-reduced-motion: reduce) { .ov2433 * { animation: none !important; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov2433" role="img" aria-label={`Find The Original Array of Prefix Xor: ${steps.join(', then ')}`}>
      <style>{css}</style>
      <div className="ov2433-title">Find The Original Array of Prefix Xor</div>
      <div className="ov2433-track">
        {steps.map((label, i) => (
          <span key={label} style={{ display: 'contents' }}>
            <span className="ov2433-chip" style={{ animationDelay: `${i * 0.6}s` }}>{label}</span>
            {i < steps.length - 1 && <span className="ov2433-arrow" style={{ animationDelay: `${i * 0.6 + 0.3}s` }}>→</span>}
          </span>
        ))}
      </div>
      <div className="ov2433-badge" aria-hidden="true">🔢</div>
    </div>
  )
}
