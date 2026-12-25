const css = `
.ov2552 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2552 svg { width: 100%; max-width: 420px; height: auto; }
.ov2552 .box { fill: var(--surface2); stroke: var(--border); }
.ov2552 .hi { fill: var(--primary); opacity: 0.35; }
.ov2552 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2552 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2552 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2552-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2552-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2552 .move { animation: ov2552-a 4s ease-in-out infinite; }
.ov2552 .pulse { animation: ov2552-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2552 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2552" role="img" aria-label="Four indices ordered left to right">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3].map(i=><g key={i}><rect className="box" x={36+i*64} y="40" width="46" height="34" rx="6" /><text x={59+i*64} y="57">{"i"+(i+1)}</text></g>)}
        <path className="pulse" d="M59 30 Q 150 2 241 30" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">indices must be in the required order</text>
      </svg>
      <p className="cap">Count quadruples of indices in increasing order</p>
    </div>
  )
}
