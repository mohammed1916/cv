const css = `
.ov2538 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2538 svg { width: 100%; max-width: 420px; height: auto; }
.ov2538 .box { fill: var(--surface2); stroke: var(--border); }
.ov2538 .hi { fill: var(--primary); opacity: 0.35; }
.ov2538 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2538 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2538 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2538-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2538-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2538 .move { animation: ov2538-a 4s ease-in-out infinite; }
.ov2538 .pulse { animation: ov2538-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2538 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2538" role="img" aria-label="Tree of priced nodes with a long path highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="60" y1="66" x2="160" y2="30" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="30" x2="260" y2="66" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="30" x2="160" y2="104" stroke="var(--border)" strokeWidth="2" />
        {[[60,66,"4"],[160,30,"7"],[260,66,"2"],[160,104,"9"]].map(([x,y,p],i)=><g key={i}><circle cx={x} cy={y} r="14" className="box" /><text x={x} y={y}>{p}</text></g>)}
        <path className="pulse" d="M60 66 L160 30 L260 66" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="124">compare the heaviest and lightest path</text>
      </svg>
      <p className="cap">Largest gap between max and min price paths in a tree</p>
    </div>
  )
}
