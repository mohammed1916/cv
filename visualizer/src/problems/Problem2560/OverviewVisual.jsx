const css = `
.ov2560 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2560 svg { width: 100%; max-width: 420px; height: auto; }
.ov2560 .box { fill: var(--surface2); stroke: var(--border); }
.ov2560 .hi { fill: var(--primary); opacity: 0.35; }
.ov2560 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2560 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2560 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2560-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2560-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2560 .move { animation: ov2560-a 4s ease-in-out infinite; }
.ov2560 .pulse { animation: ov2560-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2560 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2560" role="img" aria-label="Houses with alternate picks and the cap">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[4,9,3,7,2].map((v,i)=><g key={i}><rect className={i%2===0?"hi":"box"} x={22+i*56} y={80-v*3} width="44" height={v*3} rx="5" /><text x={44+i*56} y="94">{v}</text></g>)}
        <text className="pulse dim" x="160" y="18">no two adjacent houses</text>
      </svg>
      <p className="cap">Rob houses with no two neighbours, minimise the largest robbed value</p>
    </div>
  )
}
