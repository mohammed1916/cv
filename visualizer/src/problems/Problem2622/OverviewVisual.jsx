const css = `
.ov2622 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2622 svg { width: 100%; max-width: 420px; height: auto; }
.ov2622 .box { fill: var(--surface2); stroke: var(--border); }
.ov2622 .hi { fill: var(--primary); opacity: 0.35; }
.ov2622 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2622 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2622 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2622-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2622-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2622 .move { animation: ov2622-a 4s ease-in-out infinite; }
.ov2622 .pulse { animation: ov2622-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2622 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2622" role="img" aria-label="Cache slots with a timer counting down to expiry">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2].map(i=><g key={i}><rect className={i===1?"hi":"box"} x={40+i*80} y="30" width="64" height="36" rx="6" /><text x={72+i*80} y="48">{"k"+i}</text><rect className="move" x={40+i*80} y="74" width="64" height="6" rx="3" fill="var(--primary)" /></g>)}
        <text className="dim" x="160" y="118">entries disappear once their time runs out</text>
      </svg>
      <p className="cap">Cache entries that expire after a time limit</p>
    </div>
  )
}
