const css = `
.ov2609 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2609 svg { width: 100%; max-width: 420px; height: auto; }
.ov2609 .box { fill: var(--surface2); stroke: var(--border); }
.ov2609 .hi { fill: var(--primary); opacity: 0.35; }
.ov2609 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2609 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2609 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2609-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2609-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2609 .move { animation: ov2609-a 4s ease-in-out infinite; }
.ov2609 .pulse { animation: ov2609-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2609 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2609" role="img" aria-label="Binary string with a balanced window highlighted">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {"01000111".split("").map((c,i)=><g key={i}><rect className={i>=0&&i<=3?"hi":"box"} x={12+i*36} y="40" width="30" height="34" rx="5" /><text x={27+i*36} y="57">{c}</text></g>)}
        <rect className="move" x="8" y="32" width="112" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="110">longest run with equal zeros and ones</text>
      </svg>
      <p className="cap">Find the longest balanced binary substring</p>
    </div>
  )
}
