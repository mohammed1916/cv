const css = `
.ov2633 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2633 svg { width: 100%; max-width: 420px; height: auto; }
.ov2633 .box { fill: var(--surface2); stroke: var(--border); }
.ov2633 .hi { fill: var(--primary); opacity: 0.35; }
.ov2633 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2633 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2633 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2633-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2633-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2633 .move { animation: ov2633-a 4s ease-in-out infinite; }
.ov2633 .pulse { animation: ov2633-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2633 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2633" role="img" aria-label="Nested value written out as text">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="40" y="30" width="240" height="28" rx="6" /><text x="160" y="44">{"{ a: [1, 2] }"}</text>
        <text className="pulse dim" x="160" y="90">build text for objects, arrays, primitives</text>
      </svg>
      <p className="cap">Turn a value into a JSON string without the built-in helper</p>
    </div>
  )
}
