const css = `
.ov2526 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2526 svg { width: 100%; max-width: 420px; height: auto; }
.ov2526 .box { fill: var(--surface2); stroke: var(--border); }
.ov2526 .hi { fill: var(--primary); opacity: 0.35; }
.ov2526 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2526 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2526 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2526-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2526-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2526 .move { animation: ov2526-a 4s ease-in-out infinite; }
.ov2526 .pulse { animation: ov2526-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2526 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2526" role="img" aria-label="Values arriving one at a time with a rolling window">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[4,4,4,4,9].map((v,i)=><g key={i}><rect className={i===4?"hi":"box"} x={22+i*58} y="40" width="48" height="34" rx="6" /><text x={46+i*58} y="57">{v}</text></g>)}
        <text className="pulse dim" x="160" y="22">new values stream in</text>
        <text className="dim" x="160" y="108">update the last-k answer each time</text>
      </svg>
      <p className="cap">Report consecutive-run answers as each new value streams in</p>
    </div>
  )
}
