const css = `
.ov2627 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2627 svg { width: 100%; max-width: 420px; height: auto; }
.ov2627 .box { fill: var(--surface2); stroke: var(--border); }
.ov2627 .hi { fill: var(--primary); opacity: 0.35; }
.ov2627 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2627 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2627 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2627-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2627-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2627 .move { animation: ov2627-a 4s ease-in-out infinite; }
.ov2627 .pulse { animation: ov2627-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2627 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2627" role="img" aria-label="Bursts of calls with one run after the quiet gap">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[20,25,30].map((x,i)=><rect key={i} className="box" x={x+i*16} y="30" width="12" height="36" rx="3" />)}
        <rect className="hi" x="200" y="30" width="12" height="36" rx="3" />
        <line x1="32" y1="82" x2="300" y2="82" stroke="var(--border)" strokeWidth="2" />
        <text className="pulse dim" x="160" y="108">one call fires after the pause</text>
      </svg>
      <p className="cap">Debounce: run only after calls stop for a wait time</p>
    </div>
  )
}
