const css = `
.ov2540 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2540 svg { width: 100%; max-width: 420px; height: auto; }
.ov2540 .box { fill: var(--surface2); stroke: var(--border); }
.ov2540 .hi { fill: var(--primary); opacity: 0.35; }
.ov2540 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2540 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2540 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2540-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2540-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2540 .move { animation: ov2540-a 4s ease-in-out infinite; }
.ov2540 .pulse { animation: ov2540-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2540 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2540" role="img" aria-label="Two sorted lists with a shared value joined">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3,5].map((v,i)=><g key={i}><rect className={v===2?"hi":"box"} x={24+i*44} y="20" width="36" height="26" rx="5" /><text x={42+i*44} y="33">{v}</text></g>)}
        {[2,4,6].map((v,i)=><g key={i}><rect className={v===2?"hi":"box"} x={24+i*44} y="82" width="36" height="26" rx="5" /><text x={42+i*44} y="95">{v}</text></g>)}
        <path className="pulse" d="M66 46 L66 80" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="122">first value appearing in both</text>
      </svg>
      <p className="cap">Smallest value present in both sorted lists</p>
    </div>
  )
}
