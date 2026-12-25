const css = `
.ov2515 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2515 svg { width: 100%; max-width: 420px; height: auto; }
.ov2515 .box { fill: var(--surface2); stroke: var(--border); }
.ov2515 .hi { fill: var(--primary); opacity: 0.35; }
.ov2515 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2515 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2515 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2515-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2515-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2515 .move { animation: ov2515-a 4s ease-in-out infinite; }
.ov2515 .pulse { animation: ov2515-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2515 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2515" role="img" aria-label="Ring of words with the nearest target highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <circle cx="160" cy="65" r="44" fill="none" stroke="var(--border)" strokeWidth="2" />
        {["a","b","c","a","d"].map((w,i)=>{const a=i*2*Math.PI/5-Math.PI/2; const x=160+44*Math.cos(a), y=65+44*Math.sin(a); return <g key={i}><circle cx={x} cy={y} r="12" className={w==="a"?"hi":"box"} /><text x={x} y={y}>{w}</text></g>})}
        <circle className="pulse" cx="160" cy="65" r="5" fill="var(--primary)" />
        <text className="dim" x="160" y="124">walk either way around the ring</text>
      </svg>
      <p className="cap">Shortest circular distance from a start to the target word</p>
    </div>
  )
}
