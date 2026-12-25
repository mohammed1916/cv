const css = `
.ov2498 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2498 svg { width: 100%; max-width: 420px; height: auto; }
.ov2498 .box { fill: var(--surface2); stroke: var(--border); }
.ov2498 .hi { fill: var(--primary); opacity: 0.35; }
.ov2498 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2498 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2498 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2498-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2498-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2498 .move { animation: ov2498-a 4s ease-in-out infinite; }
.ov2498 .pulse { animation: ov2498-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2498 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2498" role="img" aria-label="Stones on a line with alternating jumps">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,2,5,6,7].map((v,i)=><g key={i}><circle cx={30+i*64} cy="58" r="14" className="box" /><text x={30+i*64} y="58">{v}</text></g>)}
        <path className="move" d="M30 36 Q 62 6 94 36" fill="none" stroke="var(--primary)" strokeWidth="2" markerEnd="" />
        <text className="dim" x="160" y="110">the longest single jump should be as small as possible</text>
      </svg>
      <p className="cap">Frog hops alternately forward and back across the stones</p>
    </div>
  )
}
