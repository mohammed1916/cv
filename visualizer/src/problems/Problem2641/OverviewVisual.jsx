const css = `
.ov2641 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2641 svg { width: 100%; max-width: 420px; height: auto; }
.ov2641 .box { fill: var(--surface2); stroke: var(--border); }
.ov2641 .hi { fill: var(--primary); opacity: 0.35; }
.ov2641 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2641 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2641 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2641-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2641-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2641 .move { animation: ov2641-a 4s ease-in-out infinite; }
.ov2641 .pulse { animation: ov2641-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2641 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2641" role="img" aria-label="Binary tree with cousins at the same depth linked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="160" y1="20" x2="90" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="20" x2="230" y2="60" stroke="var(--border)" strokeWidth="2" />
        {[[160,20],[90,60],[230,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="12" className="box" />)}
        <path className="pulse" d="M90 60 L230 60" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4 3" />
        <text className="dim" x="160" y="112">cousins sit on the same level, different parent</text>
      </svg>
      <p className="cap">Replace each node value with the sum of its cousins</p>
    </div>
  )
}
