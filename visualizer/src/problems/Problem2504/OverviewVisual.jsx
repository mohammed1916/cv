const css = `
.ov2504 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2504 svg { width: 100%; max-width: 420px; height: auto; }
.ov2504 .box { fill: var(--surface2); stroke: var(--border); }
.ov2504 .hi { fill: var(--primary); opacity: 0.35; }
.ov2504 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2504 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2504 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2504-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2504-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2504 .move { animation: ov2504-a 4s ease-in-out infinite; }
.ov2504 .pulse { animation: ov2504-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2504 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2504" role="img" aria-label="Table rows joining a name with a profession initial">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["Ann","Doctor"],["Bo","Chef"],["Cy","Pilot"]].map(([n,p],i)=><g key={n}><rect className="box" x="30" y={18+i*34} width="110" height="26" rx="5" /><text x="85" y={31+i*34}>{n}</text><text x="170" y={31+i*34}>{"→"}</text><rect className="box" x="200" y={18+i*34} width="90" height="26" rx="5" /><text className="pulse" x="245" y={31+i*34}>{n} ({p[0]})</text></g>)}
        <text className="dim" x="160" y="122">Name (first letter of profession), by id</text>
      </svg>
      <p className="cap">Show each person name with the first letter of their profession</p>
    </div>
  )
}
