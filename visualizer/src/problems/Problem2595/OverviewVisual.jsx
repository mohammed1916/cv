const css = `
.ov2595 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2595 svg { width: 100%; max-width: 420px; height: auto; }
.ov2595 .box { fill: var(--surface2); stroke: var(--border); }
.ov2595 .hi { fill: var(--primary); opacity: 0.35; }
.ov2595 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2595 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2595 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2595-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2595-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2595 .move { animation: ov2595-a 4s ease-in-out infinite; }
.ov2595 .pulse { animation: ov2595-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2595 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2595" role="img" aria-label="Binary bits with even and odd positions marked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,0,1,1,0,1].map((b,i)=><g key={i}><rect className={b?"hi":"box"} x={24+i*46} y="40" width="36" height="34" rx="6" /><text x={42+i*46} y="57">{b}</text><text className="dim" x={42+i*46} y="90">{i%2?"odd":"even"}</text></g>)}
        <text className="dim" x="160" y="118">lit bits sorted into two position groups</text>
      </svg>
      <p className="cap">Count the even and odd positioned set bits of a number</p>
    </div>
  )
}
