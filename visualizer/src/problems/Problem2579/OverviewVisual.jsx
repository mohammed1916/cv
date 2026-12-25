const css = `
.ov2579 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2579 svg { width: 100%; max-width: 420px; height: auto; }
.ov2579 .box { fill: var(--surface2); stroke: var(--border); }
.ov2579 .hi { fill: var(--primary); opacity: 0.35; }
.ov2579 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2579 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2579 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2579-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2579-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2579 .move { animation: ov2579-a 4s ease-in-out infinite; }
.ov2579 .pulse { animation: ov2579-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2579 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2579" role="img" aria-label="Growing square of coloured cells over minutes">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3].map(s=><rect key={s} className={s===3?"hi":"box"} x={160-s*16} y={66-s*12} width={s*32} height={s*24} rx="2" />)}
        <text className="pulse dim" x="160" y="122">each minute adds a ring of cells</text>
      </svg>
      <p className="cap">Count coloured cells after each minute of a growing square</p>
    </div>
  )
}
