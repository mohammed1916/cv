const css = `
.ov2509 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2509 svg { width: 100%; max-width: 420px; height: auto; }
.ov2509 .box { fill: var(--surface2); stroke: var(--border); }
.ov2509 .hi { fill: var(--primary); opacity: 0.35; }
.ov2509 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2509 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2509 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2509-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2509-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2509 .move { animation: ov2509-a 4s ease-in-out infinite; }
.ov2509 .pulse { animation: ov2509-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2509 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2509" role="img" aria-label="Binary tree with a dashed edge closing a cycle">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="160" y1="20" x2="90" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="20" x2="230" y2="60" stroke="var(--border)" strokeWidth="2" />
        <line x1="90" y1="60" x2="60" y2="104" stroke="var(--border)" strokeWidth="2" /><line x1="230" y1="60" x2="260" y2="104" stroke="var(--border)" strokeWidth="2" />
        <path className="pulse" d="M60 104 Q 160 130 260 104" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 4" />
        {[[160,20],[90,60],[230,60],[60,104],[260,104]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="10" className="box" />)}
        <text className="dim" x="160" y="8">new edge closes a loop</text>
      </svg>
      <p className="cap">Add one edge in a binary tree and measure the cycle it closes</p>
    </div>
  )
}
