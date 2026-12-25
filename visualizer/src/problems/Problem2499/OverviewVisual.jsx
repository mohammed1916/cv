const css = `
.ov2499 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2499 svg { width: 100%; max-width: 420px; height: auto; }
.ov2499 .box { fill: var(--surface2); stroke: var(--border); }
.ov2499 .hi { fill: var(--primary); opacity: 0.35; }
.ov2499 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2499 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2499 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2499-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2499-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2499 .move { animation: ov2499-a 4s ease-in-out infinite; }
.ov2499 .pulse { animation: ov2499-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2499 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2499" role="img" aria-label="Two rows of values where matching columns get swapped">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3].map((v,i)=><g key={i}><rect className="box" x={60+i*70} y="20" width="50" height="28" rx="6" /><text x={85+i*70} y="34">{v}</text></g>)}
        {[1,2,4].map((v,i)=><g key={i}><rect className={i===1?"hi":"box"} x={60+i*70} y="76" width="50" height="28" rx="6" /><text x={85+i*70} y="90">{v}</text></g>)}
        <path className="pulse" d="M160 50 L160 74" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="122">no column may end with equal values</text>
      </svg>
      <p className="cap">Swap across two arrays until no position matches, at minimum cost</p>
    </div>
  )
}
