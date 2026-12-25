const css = `
.ov2605 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2605 svg { width: 100%; max-width: 420px; height: auto; }
.ov2605 .box { fill: var(--surface2); stroke: var(--border); }
.ov2605 .hi { fill: var(--primary); opacity: 0.35; }
.ov2605 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2605 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2605 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2605-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2605-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2605 .move { animation: ov2605-a 4s ease-in-out infinite; }
.ov2605 .pulse { animation: ov2605-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2605 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2605" role="img" aria-label="Two digit lists combined into a small number">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,5,9].map((d,i)=><g key={i}><rect className="box" x={40+i*40} y="20" width="30" height="26" rx="4" /><text x={55+i*40} y="33">{d}</text></g>)}
        {[3,7].map((d,i)=><g key={i}><rect className="hi" x={40+i*40} y="70" width="30" height="26" rx="4" /><text x={55+i*40} y="83">{d}</text></g>)}
        <text className="pulse dim" x="160" y="118">pick the smallest, use both lists</text>
      </svg>
      <p className="cap">Form the smallest number using at least one digit from each array</p>
    </div>
  )
}
