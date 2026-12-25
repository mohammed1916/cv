const css = `
.ov2588 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2588 svg { width: 100%; max-width: 420px; height: auto; }
.ov2588 .box { fill: var(--surface2); stroke: var(--border); }
.ov2588 .hi { fill: var(--primary); opacity: 0.35; }
.ov2588 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2588 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2588 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2588-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2588-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2588 .move { animation: ov2588-a 4s ease-in-out infinite; }
.ov2588 .pulse { animation: ov2588-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2588 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2588" role="img" aria-label="Array with a window whose xor is zero">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3,0,3].map((v,i)=><g key={i}><rect className={i>=1&&i<=3?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <rect className="move" x="18" y="32" width="150" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="110">count windows whose xor is zero</text>
      </svg>
      <p className="cap">Count subarrays whose values xor to zero</p>
    </div>
  )
}
