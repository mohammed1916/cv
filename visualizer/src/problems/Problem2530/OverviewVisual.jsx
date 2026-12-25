const css = `
.ov2530 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2530 svg { width: 100%; max-width: 420px; height: auto; }
.ov2530 .box { fill: var(--surface2); stroke: var(--border); }
.ov2530 .hi { fill: var(--primary); opacity: 0.35; }
.ov2530 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2530 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2530 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2530-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2530-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2530 .move { animation: ov2530-a 4s ease-in-out infinite; }
.ov2530 .pulse { animation: ov2530-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2530 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2530" role="img" aria-label="Stack of values with the largest pulled off and shrunk">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[9,6,3].map((v,i)=><g key={i}><rect className={i===0?"hi":"box"} x={60+i*70} y={80-v*4} width="44" height={v*4} rx="5" /><text x={82+i*70} y="106">{v}</text></g>)}
        <path className="move" d="M80 40 L140 16" stroke="var(--primary)" strokeWidth="2" fill="none" />
        <text className="dim" x="160" y="122">take the max, add ceiling of max over 3</text>
      </svg>
      <p className="cap">Remove the largest value each time, add a third of it</p>
    </div>
  )
}
