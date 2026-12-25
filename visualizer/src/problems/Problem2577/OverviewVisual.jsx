const css = `
.ov2577 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2577 svg { width: 100%; max-width: 420px; height: auto; }
.ov2577 .box { fill: var(--surface2); stroke: var(--border); }
.ov2577 .hi { fill: var(--primary); opacity: 0.35; }
.ov2577 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2577 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2577 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2577-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2577-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2577 .move { animation: ov2577-a 4s ease-in-out infinite; }
.ov2577 .pulse { animation: ov2577-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2577 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2577" role="img" aria-label="Grid where each cell opens at a set time">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {Array.from({length:6},(_,i)=><rect key={i} className={i===5?"hi":"box"} x={24+(i%3)*90} y={20+Math.floor(i/3)*44} width="70" height="34" rx="5" />)}
        <rect className="pulse" x="24" y="20" width="70" height="34" rx="5" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="122">wait when a cell is not yet open</text>
      </svg>
      <p className="cap">Earliest time to reach the bottom-right cell with timed entry</p>
    </div>
  )
}
