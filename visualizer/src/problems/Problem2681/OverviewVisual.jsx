const css = `
.ov2681 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2681 svg { width: 100%; max-width: 420px; height: auto; }
.ov2681 .box { fill: var(--surface2); stroke: var(--border); }
.ov2681 .hi { fill: var(--primary); opacity: 0.35; }
.ov2681 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2681 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2681 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2681-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2681-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2681 .move { animation: ov2681-a 4s ease-in-out infinite; }
.ov2681 .pulse { animation: ov2681-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2681 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2681" role="img" aria-label="Heroes grouped with power shown per group">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,3,5].map((v,i)=><g key={i}><circle cx={60+i*70} cy="46" r="16" className={i===2?"hi":"box"} /><text x={60+i*70} y="46">{v}</text></g>)}
        <text className="pulse dim" x="160" y="104">power = max squared times min</text>
        <text className="dim" x="160" y="122">add over every non-empty group</text>
      </svg>
      <p className="cap">Sum the powers of every group: largest squared times smallest</p>
    </div>
  )
}
