const css = `
.ov2490 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2490 svg { width: 100%; max-width: 420px; height: auto; }
.ov2490 .box { fill: var(--surface2); stroke: var(--border); }
.ov2490 .hi { fill: var(--primary); opacity: 0.35; }
.ov2490 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2490 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2490 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2490-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2490-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2490 .move { animation: ov2490-a 4s ease-in-out infinite; }
.ov2490 .pulse { animation: ov2490-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2490 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2490" role="img" aria-label="Circular ring of words with links between neighbours">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <circle cx="160" cy="65" r="44" fill="none" stroke="var(--border)" strokeWidth="2" />
        {["tree","eel","lab","bat"].map((w,i)=>{const a=i*Math.PI/2-Math.PI/2; const x=160+44*Math.cos(a), y=65+44*Math.sin(a); return <g key={w}><rect className="box" x={x-24} y={y-11} width="48" height="22" rx="10" /><text x={x} y={y}>{w}</text></g>})}
        <circle className="pulse" cx="160" cy="65" r="6" fill="var(--primary)" />
        <text className="dim" x="160" y="122">last letter links to next first letter</text>
      </svg>
      <p className="cap">Each word must start with the last letter of the previous one, wrapping around</p>
    </div>
  )
}
