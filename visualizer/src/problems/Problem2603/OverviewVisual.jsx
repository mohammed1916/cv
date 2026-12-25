const css = `
.ov2603 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2603 svg { width: 100%; max-width: 420px; height: auto; }
.ov2603 .box { fill: var(--surface2); stroke: var(--border); }
.ov2603 .hi { fill: var(--primary); opacity: 0.35; }
.ov2603 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2603 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2603 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2603-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2603-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2603 .move { animation: ov2603-a 4s ease-in-out infinite; }
.ov2603 .pulse { animation: ov2603-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2603 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2603" role="img" aria-label="Tree with coins and a walk around it">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="160" y1="22" x2="90" y2="62" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="22" x2="230" y2="62" stroke="var(--border)" strokeWidth="2" /><line x1="230" y1="62" x2="270" y2="108" stroke="var(--border)" strokeWidth="2" />
        {[[160,22],[90,62],[230,62],[270,108]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="11" className={i%2?"hi":"box"} />)}
        <path className="pulse" d="M160 22 L230 62 L270 108" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4 3" />
        <text className="dim" x="160" y="124">visit the coin nodes and come back</text>
      </svg>
      <p className="cap">Collect coins in a tree and return to the start with fewest moves</p>
    </div>
  )
}
