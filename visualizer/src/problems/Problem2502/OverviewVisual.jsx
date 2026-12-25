const css = `
.ov2502 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2502 svg { width: 100%; max-width: 420px; height: auto; }
.ov2502 .box { fill: var(--surface2); stroke: var(--border); }
.ov2502 .hi { fill: var(--primary); opacity: 0.35; }
.ov2502 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2502 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2502 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2502-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2502-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2502 .move { animation: ov2502-a 4s ease-in-out infinite; }
.ov2502 .pulse { animation: ov2502-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2502 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2502" role="img" aria-label="Memory strip with blocks allocated and freed">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {Array.from({length:10},(_,i)=><rect key={i} className={i<3?"hi":"box"} x={12+i*30} y="48" width="26" height="30" rx="4" />)}
        <rect className="move" x="12" y="40" width="26" height="46" rx="4" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">find the leftmost gap, mark it used</text>
      </svg>
      <p className="cap">Allocate the leftmost free block, free by block id</p>
    </div>
  )
}
