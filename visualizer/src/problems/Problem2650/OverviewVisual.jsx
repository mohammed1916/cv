const css = `
.ov2650 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2650 svg { width: 100%; max-width: 420px; height: auto; }
.ov2650 .box { fill: var(--surface2); stroke: var(--border); }
.ov2650 .hi { fill: var(--primary); opacity: 0.35; }
.ov2650 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2650 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2650 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2650-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2650-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2650 .move { animation: ov2650-a 4s ease-in-out infinite; }
.ov2650 .pulse { animation: ov2650-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2650 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2650" role="img" aria-label="Steps running until a cancel signal stops them">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3].map(i=><rect key={i} className={i<2?"hi":"box"} x={22+i*72} y="40" width="60" height="30" rx="6" />)}
        <line className="pulse" x1="170" y1="20" x2="170" y2="84" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">later steps never run after cancel</text>
      </svg>
      <p className="cap">Make a function that can be cancelled mid-run</p>
    </div>
  )
}
