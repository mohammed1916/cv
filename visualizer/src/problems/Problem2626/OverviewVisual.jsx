const css = `
.ov2626 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2626 svg { width: 100%; max-width: 420px; height: auto; }
.ov2626 .box { fill: var(--surface2); stroke: var(--border); }
.ov2626 .hi { fill: var(--primary); opacity: 0.35; }
.ov2626 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2626 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2626 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2626-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2626-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2626 .move { animation: ov2626-a 4s ease-in-out infinite; }
.ov2626 .pulse { animation: ov2626-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2626 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2626" role="img" aria-label="Values folded into one running total">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,3,4].map((v,i)=><g key={i}><rect className="box" x={30+i*70} y="34" width="50" height="30" rx="6" /><text x={55+i*70} y="49">{v}</text></g>)}
        <path className="move" d="M80 66 L220 66" stroke="var(--primary)" strokeWidth="2" />
        <text className="pulse dim" x="160" y="104">combine step by step into one value</text>
      </svg>
      <p className="cap">Reduce an array by applying a function from left to right</p>
    </div>
  )
}
