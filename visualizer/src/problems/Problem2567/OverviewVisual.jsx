const css = `
.ov2567 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2567 svg { width: 100%; max-width: 420px; height: auto; }
.ov2567 .box { fill: var(--surface2); stroke: var(--border); }
.ov2567 .hi { fill: var(--primary); opacity: 0.35; }
.ov2567 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2567 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2567 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2567-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2567-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2567 .move { animation: ov2567-a 4s ease-in-out infinite; }
.ov2567 .pulse { animation: ov2567-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2567 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2567" role="img" aria-label="Array values compared to the first value">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,4,7,8,5].map((v,i)=><g key={i}><rect className={i===0?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">spot the best match in the list</text>
      </svg>
      <p className="cap">Pick a value to match a numeric pattern across the array</p>
    </div>
  )
}
