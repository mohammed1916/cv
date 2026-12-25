const css = `
.ov2537 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2537 svg { width: 100%; max-width: 420px; height: auto; }
.ov2537 .box { fill: var(--surface2); stroke: var(--border); }
.ov2537 .hi { fill: var(--primary); opacity: 0.35; }
.ov2537 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2537 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2537 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2537-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2537-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2537 .move { animation: ov2537-a 4s ease-in-out infinite; }
.ov2537 .pulse { animation: ov2537-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2537 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2537" role="img" aria-label="Array with equal-value pairs linked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,1,2,3].map((v,i)=><g key={i}><rect className={v===1||v===2?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <path className="pulse" d="M45 32 Q 105 6 164 32" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">count windows with enough equal pairs</text>
      </svg>
      <p className="cap">Count subarrays with at least k pairs of equal values</p>
    </div>
  )
}
