const css = `
.ov2657 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2657 svg { width: 100%; max-width: 420px; height: auto; }
.ov2657 .box { fill: var(--surface2); stroke: var(--border); }
.ov2657 .hi { fill: var(--primary); opacity: 0.35; }
.ov2657 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2657 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2657 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2657-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2657-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2657 .move { animation: ov2657-a 4s ease-in-out infinite; }
.ov2657 .pulse { animation: ov2657-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2657 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2657" role="img" aria-label="Two permutations with prefix overlap counted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,3,2].map((v,i)=><rect key={i} className={i<2?"hi":"box"} x={40+i*46} y="22" width="38" height="26" rx="4" />)}
        {[2,1,3].map((v,i)=><rect key={i} className={i<2?"hi":"box"} x={40+i*46} y="72" width="38" height="26" rx="4" />)}
        <text className="pulse dim" x="160" y="118">common count grows with each prefix</text>
      </svg>
      <p className="cap">Count common values in the prefixes of two permutations</p>
    </div>
  )
}
