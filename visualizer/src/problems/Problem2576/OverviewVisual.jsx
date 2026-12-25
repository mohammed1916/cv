const css = `
.ov2576 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2576 svg { width: 100%; max-width: 420px; height: auto; }
.ov2576 .box { fill: var(--surface2); stroke: var(--border); }
.ov2576 .hi { fill: var(--primary); opacity: 0.35; }
.ov2576 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2576 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2576 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2576-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2576-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2576 .move { animation: ov2576-a 4s ease-in-out infinite; }
.ov2576 .pulse { animation: ov2576-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2576 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2576" role="img" aria-label="Sorted values paired so a small value is at most half a larger one">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,4,5,9,11].map((v,i)=><g key={i}><rect className={i<2?"hi":"box"} x={24+i*56} y="40" width="44" height="34" rx="6" /><text x={46+i*56} y="57">{v}</text></g>)}
        <path className="pulse" d="M46 32 Q 102 8 158 32" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">count the marked index pairs</text>
      </svg>
      <p className="cap">Pair indices so the smaller is at most half the larger</p>
    </div>
  )
}
