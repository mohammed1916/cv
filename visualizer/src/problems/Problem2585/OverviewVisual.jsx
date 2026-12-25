const css = `
.ov2585 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2585 svg { width: 100%; max-width: 420px; height: auto; }
.ov2585 .box { fill: var(--surface2); stroke: var(--border); }
.ov2585 .hi { fill: var(--primary); opacity: 0.35; }
.ov2585 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2585 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2585 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2585-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2585-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2585 .move { animation: ov2585-a 4s ease-in-out infinite; }
.ov2585 .pulse { animation: ov2585-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2585 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2585" role="img" aria-label="Question types with counts and points">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[3,2],[2,5]].map(([c,m],i)=><g key={i}><rect className="box" x={40+i*120} y="30" width="90" height="40" rx="8" /><text x={85+i*120} y="46">{c+" x "+m}</text></g>)}
        <text className="pulse dim" x="160" y="106">combine types to reach the exact target</text>
      </svg>
      <p className="cap">Count ways to score exactly a target from question types</p>
    </div>
  )
}
