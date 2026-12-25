const css = `
.ov2546 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2546 svg { width: 100%; max-width: 420px; height: auto; }
.ov2546 .box { fill: var(--surface2); stroke: var(--border); }
.ov2546 .hi { fill: var(--primary); opacity: 0.35; }
.ov2546 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2546 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2546 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2546-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2546-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2546 .move { animation: ov2546-a 4s ease-in-out infinite; }
.ov2546 .pulse { animation: ov2546-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2546 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2546" role="img" aria-label="Two binary strings compared bit by bit">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {"1010".split("").map((c,i)=><g key={i}><rect className="box" x={60+i*32} y="22" width="26" height="28" rx="4" /><text x={73+i*32} y="36">{c}</text></g>)}
        {"0110".split("").map((c,i)=><g key={i}><rect className={c==="1"?"hi":"box"} x={60+i*32} y="78" width="26" height="28" rx="4" /><text x={73+i*32} y="92">{c}</text></g>)}
        <text className="dim" x="160" y="122">can the top string be turned into the bottom</text>
      </svg>
      <p className="cap">Turn one binary string into another using allowed bit operations</p>
    </div>
  )
}
