const css = `
.ov2600 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2600 svg { width: 100%; max-width: 420px; height: auto; }
.ov2600 .box { fill: var(--surface2); stroke: var(--border); }
.ov2600 .hi { fill: var(--primary); opacity: 0.35; }
.ov2600 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2600 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2600 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2600-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2600-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2600 .move { animation: ov2600-a 4s ease-in-out infinite; }
.ov2600 .pulse { animation: ov2600-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2600 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2600" role="img" aria-label="Bag with ones, zeros and minus ones">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["1","hi"],["0","box"],["-1","box"]].map(([t,c],i)=><g key={t}><rect className={c} x={30+i*90} y="40" width="66" height="36" rx="8" /><text x={63+i*90} y="58">{t}</text></g>)}
        <text className="pulse dim" x="160" y="108">take the best k items</text>
      </svg>
      <p className="cap">Pick k items from a bag to get the largest sum</p>
    </div>
  )
}
