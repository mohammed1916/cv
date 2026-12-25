const css = `
.ov2676 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2676 svg { width: 100%; max-width: 420px; height: auto; }
.ov2676 .box { fill: var(--surface2); stroke: var(--border); }
.ov2676 .hi { fill: var(--primary); opacity: 0.35; }
.ov2676 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2676 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2676 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2676-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2676-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2676 .move { animation: ov2676-a 4s ease-in-out infinite; }
.ov2676 .pulse { animation: ov2676-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2676 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2676" role="img" aria-label="Bursts of calls with one run per wait window">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3].map(i=><rect key={i} className={i===1||i===3?"hi":"box"} x={24+i*70} y="34" width="10" height="34" rx="3" />)}
        <line x1="20" y1="84" x2="300" y2="84" stroke="var(--border)" strokeWidth="2" />
        <text className="pulse dim" x="160" y="108">at most one run per window</text>
      </svg>
      <p className="cap">Throttle: run at most once per wait, using the latest arguments</p>
    </div>
  )
}
