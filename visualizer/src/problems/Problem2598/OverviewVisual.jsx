const css = `
.ov2598 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2598 svg { width: 100%; max-width: 420px; height: auto; }
.ov2598 .box { fill: var(--surface2); stroke: var(--border); }
.ov2598 .hi { fill: var(--primary); opacity: 0.35; }
.ov2598 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2598 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2598 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2598-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2598-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2598 .move { animation: ov2598-a 4s ease-in-out infinite; }
.ov2598 .pulse { animation: ov2598-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2598 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2598" role="img" aria-label="Number line with values shifted by v">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3,4,5].map(i=><g key={i}><circle cx={30+i*50} cy="60" r="13" className={i===4?"box":"hi"} /><text x={30+i*50} y="60">{i}</text></g>)}
        <text className="pulse dim" x="160" y="104">first gap in the reachable values</text>
      </svg>
      <p className="cap">Smallest non-negative integer not reachable after adding or subtracting v</p>
    </div>
  )
}
