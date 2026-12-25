const css = `
.ov2663 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2663 svg { width: 100%; max-width: 420px; height: auto; }
.ov2663 .box { fill: var(--surface2); stroke: var(--border); }
.ov2663 .hi { fill: var(--primary); opacity: 0.35; }
.ov2663 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2663 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2663 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2663-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2663-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2663 .move { animation: ov2663-a 4s ease-in-out infinite; }
.ov2663 .pulse { animation: ov2663-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2663 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2663" role="img" aria-label="Letters stepping up one place at a time">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["a","b","c","d"].map((c,i)=><g key={i}><rect className={i===3?"hi":"box"} x={40+i*56} y="40" width="44" height="34" rx="6" /><text x={62+i*56} y="57">{c}</text></g>)}
        <text className="pulse dim" x="160" y="108">bump the last letter that can grow</text>
      </svg>
      <p className="cap">Find the smallest string greater than the input, same length</p>
    </div>
  )
}
