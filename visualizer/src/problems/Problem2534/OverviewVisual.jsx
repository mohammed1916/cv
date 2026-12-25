const css = `
.ov2534 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2534 svg { width: 100%; max-width: 420px; height: auto; }
.ov2534 .box { fill: var(--surface2); stroke: var(--border); }
.ov2534 .hi { fill: var(--primary); opacity: 0.35; }
.ov2534 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2534 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2534 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2534-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2534-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2534 .move { animation: ov2534-a 4s ease-in-out infinite; }
.ov2534 .pulse { animation: ov2534-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2534 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2534" role="img" aria-label="Queue at a door with entering and exiting people">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[["E",0],["X",1],["E",0]].map(([t,i2],i)=><g key={i}><circle cx={60+i*90} cy="56" r="16" className={i2?"box":"hi"} /><text x={60+i*90} y="56">{t}</text></g>)}
        <rect x="150" y="18" width="10" height="76" fill="var(--border)" />
        <text className="dim" x="160" y="118">entering and exiting take turns at the door</text>
      </svg>
      <p className="cap">People cross a door one at a time, each with a crossing time</p>
    </div>
  )
}
