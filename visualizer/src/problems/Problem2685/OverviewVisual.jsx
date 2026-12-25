const css = `
.ov2685 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2685 svg { width: 100%; max-width: 420px; height: auto; }
.ov2685 .box { fill: var(--surface2); stroke: var(--border); }
.ov2685 .hi { fill: var(--primary); opacity: 0.35; }
.ov2685 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2685 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2685 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2685-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2685-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2685 .move { animation: ov2685-a 4s ease-in-out infinite; }
.ov2685 .pulse { animation: ov2685-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2685 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2685" role="img" aria-label="Graph with a fully linked group highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[60,30],[110,30],[85,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" className="hi" />)}
        <line x1="60" y1="30" x2="110" y2="30" stroke="var(--primary)" strokeWidth="2" /><line x1="60" y1="30" x2="85" y2="60" stroke="var(--primary)" strokeWidth="2" /><line x1="110" y1="30" x2="85" y2="60" stroke="var(--primary)" strokeWidth="2" />
        {[[220,40],[260,90]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" className="box" />)}
        <line x1="220" y1="40" x2="260" y2="90" stroke="var(--border)" strokeWidth="2" />
        <text className="dim" x="160" y="124">a full clique counts, a path does not</text>
      </svg>
      <p className="cap">Count connected groups where every pair is linked</p>
    </div>
  )
}
