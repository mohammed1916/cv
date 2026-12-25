const css = `
.ov2612 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2612 svg { width: 100%; max-width: 420px; height: auto; }
.ov2612 .box { fill: var(--surface2); stroke: var(--border); }
.ov2612 .hi { fill: var(--primary); opacity: 0.35; }
.ov2612 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2612 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2612 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2612-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2612-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2612 .move { animation: ov2612-a 4s ease-in-out infinite; }
.ov2612 .pulse { animation: ov2612-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2612 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2612" role="img" aria-label="Array segments reversed to move a marked position">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3,4].map(i=><rect key={i} className={i===2?"hi":"box"} x={22+i*56} y="44" width="44" height="32" rx="5" />)}
        <path className="move" d="M46 36 Q 150 6 254 36" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">reverse a window to shift the one</text>
      </svg>
      <p className="cap">Minimum reverse operations to move a one to each target index</p>
    </div>
  )
}
