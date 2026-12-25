const css = `
.ov2521 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2521 svg { width: 100%; max-width: 420px; height: auto; }
.ov2521 .box { fill: var(--surface2); stroke: var(--border); }
.ov2521 .hi { fill: var(--primary); opacity: 0.35; }
.ov2521 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2521 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2521 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2521-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2521-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2521 .move { animation: ov2521-a 4s ease-in-out infinite; }
.ov2521 .pulse { animation: ov2521-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2521 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2521" role="img" aria-label="Array numbers splitting into prime factors, merged into a set">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[6,"2 3"],[10,"2 5"],[9,"3"]].map(([n,f],i)=><g key={n}><rect className="box" x={20+i*100} y="24" width="72" height="30" rx="6" /><text x={56+i*100} y="39">{n}</text><text className="pulse dim" x={56+i*100} y="72">{f}</text></g>)}
        <text className="dim" x="160" y="112">union of prime factors, each counted once</text>
      </svg>
      <p className="cap">Count distinct prime factors across the product of the array</p>
    </div>
  )
}
