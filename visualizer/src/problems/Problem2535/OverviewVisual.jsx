const css = `
.ov2535 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2535 svg { width: 100%; max-width: 420px; height: auto; }
.ov2535 .box { fill: var(--surface2); stroke: var(--border); }
.ov2535 .hi { fill: var(--primary); opacity: 0.35; }
.ov2535 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2535 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2535 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2535-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2535-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2535 .move { animation: ov2535-a 4s ease-in-out infinite; }
.ov2535 .pulse { animation: ov2535-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2535 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2535" role="img" aria-label="Numbers with the digit sum split out">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,15,6,3].map((v,i)=><g key={i}><rect className="box" x={20+i*72} y="28" width="58" height="30" rx="6" /><text x={49+i*72} y="43">{v}</text></g>)}
        <text className="pulse dim" x="160" y="90">total minus digit total</text>
        <text className="dim" x="160" y="116">absolute value of the difference</text>
      </svg>
      <p className="cap">Subtract the digit sum from the total sum</p>
    </div>
  )
}
