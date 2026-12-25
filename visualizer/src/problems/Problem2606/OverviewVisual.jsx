const css = `
.ov2606 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2606 svg { width: 100%; max-width: 420px; height: auto; }
.ov2606 .box { fill: var(--surface2); stroke: var(--border); }
.ov2606 .hi { fill: var(--primary); opacity: 0.35; }
.ov2606 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2606 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2606 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2606-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2606-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2606 .move { animation: ov2606-a 4s ease-in-out infinite; }
.ov2606 .pulse { animation: ov2606-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2606 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2606" role="img" aria-label="Letters on a line with the best run highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {["b","a","d","c","a"].map((c,i)=><g key={i}><rect className={i>=1&&i<=3?"hi":"box"} x={22+i*56} y="40" width="44" height="34" rx="6" /><text x={44+i*56} y="57">{c}</text></g>)}
        <rect className="move" x="18" y="32" width="150" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="110">extend or restart the best run</text>
      </svg>
      <p className="cap">Find the substring with the largest total letter value</p>
    </div>
  )
}
