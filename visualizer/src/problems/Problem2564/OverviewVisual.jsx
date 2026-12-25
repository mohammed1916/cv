const css = `
.ov2564 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2564 svg { width: 100%; max-width: 420px; height: auto; }
.ov2564 .box { fill: var(--surface2); stroke: var(--border); }
.ov2564 .hi { fill: var(--primary); opacity: 0.35; }
.ov2564 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2564 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2564 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2564-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2564-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2564 .move { animation: ov2564-a 4s ease-in-out infinite; }
.ov2564 .pulse { animation: ov2564-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2564 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2564" role="img" aria-label="Binary string with a shortest window highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {"10110".split("").map((c,i)=><g key={i}><rect className={i>=1&&i<=2?"hi":"box"} x={30+i*52} y="40" width="40" height="34" rx="6" /><text x={50+i*52} y="57">{c}</text></g>)}
        <rect className="move" x="78" y="32" width="72" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">shortest window matching the xor</text>
      </svg>
      <p className="cap">Find the shortest substring whose value xor a query gives a target</p>
    </div>
  )
}
