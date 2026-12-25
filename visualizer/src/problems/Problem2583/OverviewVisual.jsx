const css = `
.ov2583 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2583 svg { width: 100%; max-width: 420px; height: auto; }
.ov2583 .box { fill: var(--surface2); stroke: var(--border); }
.ov2583 .hi { fill: var(--primary); opacity: 0.35; }
.ov2583 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2583 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2583 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2583-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2583-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2583 .move { animation: ov2583-a 4s ease-in-out infinite; }
.ov2583 .pulse { animation: ov2583-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2583 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2583" role="img" aria-label="Tree with level sums listed and ranked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="160" y1="22" x2="100" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="22" x2="220" y2="60" stroke="var(--border)" strokeWidth="2" />
        {[[160,22,"5"],[100,60,"3"],[220,60,"8"]].map(([x,y,v],i)=><g key={i}><circle cx={x} cy={y} r="12" className="box" /><text x={x} y={y}>{v}</text></g>)}
        <text className="pulse dim" x="160" y="110">sum each level, pick the kth largest</text>
      </svg>
      <p className="cap">Find the kth largest level sum of a binary tree</p>
    </div>
  )
}
