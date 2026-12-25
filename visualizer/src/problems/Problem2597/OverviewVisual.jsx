const css = `
.ov2597 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2597 svg { width: 100%; max-width: 420px; height: auto; }
.ov2597 .box { fill: var(--surface2); stroke: var(--border); }
.ov2597 .hi { fill: var(--primary); opacity: 0.35; }
.ov2597 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2597 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2597 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2597-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2597-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2597 .move { animation: ov2597-a 4s ease-in-out infinite; }
.ov2597 .pulse { animation: ov2597-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2597 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2597" role="img" aria-label="Numbers with pairs differing by k linked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,3,4,6].map((v,i)=><g key={i}><circle cx={40+i*70} cy="56" r="16" className="box" /><text x={40+i*70} y="56">{v}</text></g>)}
        <path className="pulse" d="M40 34 Q 75 14 110 34" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">pick subsets avoiding linked pairs</text>
      </svg>
      <p className="cap">Count nonempty subsets with no two values differing by k</p>
    </div>
  )
}
