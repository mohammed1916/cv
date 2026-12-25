const css = `
.ov2625 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2625 svg { width: 100%; max-width: 420px; height: auto; }
.ov2625 .box { fill: var(--surface2); stroke: var(--border); }
.ov2625 .hi { fill: var(--primary); opacity: 0.35; }
.ov2625 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2625 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2625 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2625-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2625-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2625 .move { animation: ov2625-a 4s ease-in-out infinite; }
.ov2625 .pulse { animation: ov2625-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2625 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2625" role="img" aria-label="Nested boxes opening up to a depth limit">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="20" y="18" width="280" height="90" rx="10" fill="none" stroke="var(--border)" />
        <rect className="box" x="40" y="34" width="240" height="60" rx="8" fill="none" stroke="var(--primary)" strokeDasharray="4 3" />
        <rect className="hi" x="60" y="50" width="200" height="28" rx="6" />
        <text className="pulse dim" x="160" y="112">open the layers up to depth n</text>
      </svg>
      <p className="cap">Flatten a nested array down to a depth</p>
    </div>
  )
}
