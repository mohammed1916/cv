const css = `
.ov2511 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2511 svg { width: 100%; max-width: 420px; height: auto; }
.ov2511 .box { fill: var(--surface2); stroke: var(--border); }
.ov2511 .hi { fill: var(--primary); opacity: 0.35; }
.ov2511 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2511 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2511 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2511-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2511-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2511 .move { animation: ov2511-a 4s ease-in-out infinite; }
.ov2511 .pulse { animation: ov2511-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2511 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2511" role="img" aria-label="Row of forts and empty cells with a capture span">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,0,0,-1,0].map((v,i)=><g key={i}><rect className={v===1?"hi":"box"} x={22+i*58} y="44" width="50" height="36" rx="6" /><text x={47+i*58} y="62">{v===1?"F":v===-1?"E":"."}</text></g>)}
        <rect className="move" x="18" y="38" width="62" height="48" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">empty cells between your fort and an enemy</text>
      </svg>
      <p className="cap">Capture the most enemy forts from one of your forts across empty cells</p>
    </div>
  )
}
