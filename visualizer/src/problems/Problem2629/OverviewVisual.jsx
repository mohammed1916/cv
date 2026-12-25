const css = `
.ov2629 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2629 svg { width: 100%; max-width: 420px; height: auto; }
.ov2629 .box { fill: var(--surface2); stroke: var(--border); }
.ov2629 .hi { fill: var(--primary); opacity: 0.35; }
.ov2629 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2629 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2629 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2629-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2629-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2629 .move { animation: ov2629-a 4s ease-in-out infinite; }
.ov2629 .pulse { animation: ov2629-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2629 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2629" role="img" aria-label="Three function boxes chained right to left">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["sq","dbl","inc"].map((f,i)=><g key={f}><rect className={i===0?"hi":"box"} x={28+i*96} y="40" width="66" height="34" rx="8" /><text x={61+i*96} y="57">{f}</text></g>)}
        <path className="move" d="M230 58 L40 58" stroke="var(--primary)" strokeWidth="2" markerEnd="" />
        <text className="dim" x="160" y="108">apply from the right, moving left</text>
      </svg>
      <p className="cap">Compose functions so the rightmost runs first</p>
    </div>
  )
}
