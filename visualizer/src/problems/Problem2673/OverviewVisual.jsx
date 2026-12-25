const css = `
.ov2673 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2673 svg { width: 100%; max-width: 420px; height: auto; }
.ov2673 .box { fill: var(--surface2); stroke: var(--border); }
.ov2673 .hi { fill: var(--primary); opacity: 0.35; }
.ov2673 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2673 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2673 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2673-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2673-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2673 .move { animation: ov2673-a 4s ease-in-out infinite; }
.ov2673 .pulse { animation: ov2673-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2673 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2673" role="img" aria-label="Binary tree with extra costs added at branches">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="160" y1="20" x2="90" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="160" y1="20" x2="230" y2="60" stroke="var(--border)" strokeWidth="2" />
        {[[160,20],[90,60],[230,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="12" className={i===2?"hi":"box"} />)}
        <text className="pulse dim" x="160" y="112">raise the cheaper branch to match</text>
      </svg>
      <p className="cap">Add the fewest increments so every root-to-leaf path sums equally</p>
    </div>
  )
}
