const css = `
.ov2488 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2488 svg { width: 100%; max-width: 420px; height: auto; }
.ov2488 .box { fill: var(--surface2); stroke: var(--border); }
.ov2488 .hi { fill: var(--primary); opacity: 0.35; }
.ov2488 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2488 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2488 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2488-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2488-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2488 .move { animation: ov2488-a 4s ease-in-out infinite; }
.ov2488 .pulse { animation: ov2488-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2488 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2488" role="img" aria-label="Sliding window over a permutation, showing the middle value of the sorted window">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3,4].map(i => <g key={i}><rect className="box" x={20+i*56} y="40" width="50" height="40" rx="6" /><text x={45+i*56} y="60">{[3,1,5,2,4][i]}</text></g>)}
        <rect className="move" x="16" y="34" width="110" height="52" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="110">the window slides, sorts, reads its middle</text>
      </svg>
      <p className="cap">Sort each window and read its middle value</p>
    </div>
  )
}
