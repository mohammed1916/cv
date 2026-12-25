const css = `
.ov2594 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2594 svg { width: 100%; max-width: 420px; height: auto; }
.ov2594 .box { fill: var(--surface2); stroke: var(--border); }
.ov2594 .hi { fill: var(--primary); opacity: 0.35; }
.ov2594 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2594 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2594 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2594-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2594-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2594 .move { animation: ov2594-a 4s ease-in-out infinite; }
.ov2594 .pulse { animation: ov2594-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2594 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2594" role="img" aria-label="Mechanics repairing cars in parallel bars">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[3,"r2"],[2,"r1"]].map(([w,l],i)=><g key={l}><rect className="box" x="30" y={20+i*36} width="120" height="22" rx="4" /><rect className="hi" x="30" y={20+i*36} width={w*30} height="22" rx="4" /><text x="160" y={31+i*36}>{l}</text></g>)}
        <text className="dim" x="160" y="118">time grows as the square of the rank</text>
      </svg>
      <p className="cap">Find the least time for mechanics to repair all cars</p>
    </div>
  )
}
