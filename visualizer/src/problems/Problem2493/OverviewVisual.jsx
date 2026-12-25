const css = `
.ov2493 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2493 svg { width: 100%; max-width: 420px; height: auto; }
.ov2493 .box { fill: var(--surface2); stroke: var(--border); }
.ov2493 .hi { fill: var(--primary); opacity: 0.35; }
.ov2493 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2493 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2493 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2493-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2493-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2493 .move { animation: ov2493-a 4s ease-in-out infinite; }
.ov2493 .pulse { animation: ov2493-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2493 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2493" role="img" aria-label="Graph nodes sorted into level columns">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2].map(c=><g key={c}><rect x={30+c*100} y="14" width="60" height="100" rx="8" fill="none" stroke="var(--border)" strokeDasharray="4 4" /><text className="dim" x={60+c*100} y="8">level {c+1}</text></g>)}
        <circle className="box" cx="60" cy="50" r="10" /><circle className="box" cx="60" cy="90" r="10" /><circle className="box" cx="160" cy="70" r="10" /><circle className="box" cx="260" cy="40" r="10" /><circle className="box" cx="260" cy="95" r="10" />
        <line x1="60" y1="50" x2="160" y2="70" stroke="var(--primary)" strokeWidth="2" className="pulse" />
        <line x1="160" y1="70" x2="260" y2="95" stroke="var(--primary)" strokeWidth="2" className="pulse" />
        <text className="dim" x="160" y="124">every edge joins neighbouring levels</text>
      </svg>
      <p className="cap">Place nodes in levels so every edge crosses neighbouring levels</p>
    </div>
  )
}
