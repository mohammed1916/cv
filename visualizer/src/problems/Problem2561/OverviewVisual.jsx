const css = `
.ov2561 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2561 svg { width: 100%; max-width: 420px; height: auto; }
.ov2561 .box { fill: var(--surface2); stroke: var(--border); }
.ov2561 .hi { fill: var(--primary); opacity: 0.35; }
.ov2561 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2561 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2561 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2561-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2561-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2561 .move { animation: ov2561-a 4s ease-in-out infinite; }
.ov2561 .pulse { animation: ov2561-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2561 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2561" role="img" aria-label="Two baskets with matching items moved across">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[3,5].map((v,i)=><g key={i}><rect className="box" x={40+i*60} y="22" width="44" height="30" rx="6" /><text x={62+i*60} y="37">{v}</text></g>)}
        {[4,6].map((v,i)=><g key={i}><rect className="box" x={190+i*60} y="22" width="44" height="30" rx="6" /><text x={212+i*60} y="37">{v}</text></g>)}
        <path className="move" d="M80 66 L210 66" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="106">swaps cost the cheaper fruit</text>
      </svg>
      <p className="cap">Swap fruits between baskets, paying the cheaper cost, to make them match</p>
    </div>
  )
}
