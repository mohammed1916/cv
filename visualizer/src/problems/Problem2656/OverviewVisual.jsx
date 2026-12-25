const css = `
.ov2656 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2656 svg { width: 100%; max-width: 420px; height: auto; }
.ov2656 .box { fill: var(--surface2); stroke: var(--border); }
.ov2656 .hi { fill: var(--primary); opacity: 0.35; }
.ov2656 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2656 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2656 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2656-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2656-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2656 .move { animation: ov2656-a 4s ease-in-out infinite; }
.ov2656 .pulse { animation: ov2656-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2656 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2656" role="img" aria-label="Values chosen with one added to each pick">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[4,9,2,9,6].map((v,i)=><g key={i}><rect className={v===9?"hi":"box"} x={22+i*58} y="40" width="46" height="34" rx="6" /><text x={45+i*58} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="108">pick the largest, add one as you go</text>
      </svg>
      <p className="cap">Choose k elements to maximise the sum after each adds one</p>
    </div>
  )
}
