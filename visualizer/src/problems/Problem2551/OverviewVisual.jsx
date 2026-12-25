const css = `
.ov2551 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2551 svg { width: 100%; max-width: 420px; height: auto; }
.ov2551 .box { fill: var(--surface2); stroke: var(--border); }
.ov2551 .hi { fill: var(--primary); opacity: 0.35; }
.ov2551 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2551 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2551 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2551-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2551-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2551 .move { animation: ov2551-a 4s ease-in-out infinite; }
.ov2551 .pulse { animation: ov2551-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2551 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2551" role="img" aria-label="Array with a cut point split into bags">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,3,5,2].map((v,i)=><g key={i}><rect className={i<2?"hi":"box"} x={22+i*66} y="40" width="54" height="34" rx="6" /><text x={49+i*66} y="57">{v}</text></g>)}
        <line className="pulse" x1="108" y1="30" x2="108" y2="82" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">difference between largest and smallest bag split</text>
      </svg>
      <p className="cap">Cut an array into k bags, compare the most and least costly splits</p>
    </div>
  )
}
