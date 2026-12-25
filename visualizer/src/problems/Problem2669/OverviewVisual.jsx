const css = `
.ov2669 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2669 svg { width: 100%; max-width: 420px; height: auto; }
.ov2669 .box { fill: var(--surface2); stroke: var(--border); }
.ov2669 .hi { fill: var(--primary); opacity: 0.35; }
.ov2669 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2669 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2669 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2669-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2669-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2669 .move { animation: ov2669-a 4s ease-in-out infinite; }
.ov2669 .pulse { animation: ov2669-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2669 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2669" role="img" aria-label="Artist names tallied into counts">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["Ava",3],["Bo",1],["Cy",2]].map(([n,c],i)=><g key={n}><rect className="box" x="40" y={18+i*32} width="70" height="24" rx="4" /><text x="75" y={30+i*32}>{n}</text><rect className="hi" x="120" y={18+i*32} width={c*40} height="24" rx="4" /><text className="dim" x={130+c*40} y={30+i*32}>{c}</text></g>)}
        <text className="dim" x="160" y="122">rank by count, then by name</text>
      </svg>
      <p className="cap">Count artist appearances, then sort by count and name</p>
    </div>
  )
}
