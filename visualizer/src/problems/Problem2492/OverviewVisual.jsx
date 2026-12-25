const css = `
.ov2492 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2492 svg { width: 100%; max-width: 420px; height: auto; }
.ov2492 .box { fill: var(--surface2); stroke: var(--border); }
.ov2492 .hi { fill: var(--primary); opacity: 0.35; }
.ov2492 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2492 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2492 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2492-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2492-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2492 .move { animation: ov2492-a 4s ease-in-out infinite; }
.ov2492 .pulse { animation: ov2492-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2492 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2492" role="img" aria-label="Small road network with distances between cities">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[40,65,"1"],[120,30,"2"],[200,65,"3"],[280,30,"n"]].map(([x,y,l],i)=><g key={i}><circle cx={x} cy={y} r="16" fill="var(--surface2)" stroke="var(--border)" /><text x={x} y={y}>{l}</text></g>)}
        <line x1="56" y1="58" x2="104" y2="38" stroke="var(--border)" strokeWidth="2" />
        <line x1="136" y1="34" x2="184" y2="60" stroke="var(--border)" strokeWidth="2" />
        <line x1="216" y1="60" x2="264" y2="36" stroke="var(--border)" strokeWidth="2" />
        <circle className="move" cx="40" cy="65" r="5" fill="var(--primary)" />
        <text className="dim" x="160" y="115">walk the roads, keep the least total</text>
      </svg>
      <p className="cap">Shortest road distance from city 1 to city n</p>
    </div>
  )
}
