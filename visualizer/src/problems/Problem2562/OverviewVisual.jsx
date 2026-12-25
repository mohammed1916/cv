const css = `
.ov2562 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2562 svg { width: 100%; max-width: 420px; height: auto; }
.ov2562 .box { fill: var(--surface2); stroke: var(--border); }
.ov2562 .hi { fill: var(--primary); opacity: 0.35; }
.ov2562 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2562 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2562 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2562-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2562-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2562 .move { animation: ov2562-a 4s ease-in-out infinite; }
.ov2562 .pulse { animation: ov2562-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2562 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2562" role="img" aria-label="Array ends joined as digit pairs">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[7,52,2,4].map((v,i)=><g key={i}><rect className={i===0||i===3?"hi":"box"} x={22+i*70} y="40" width="50" height="34" rx="6" /><text x={47+i*70} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">join the outer pair, then move inward</text>
      </svg>
      <p className="cap">Concatenate values from both ends of an array and sum them</p>
    </div>
  )
}
