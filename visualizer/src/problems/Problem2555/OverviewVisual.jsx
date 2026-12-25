const css = `
.ov2555 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2555 svg { width: 100%; max-width: 420px; height: auto; }
.ov2555 .box { fill: var(--surface2); stroke: var(--border); }
.ov2555 .hi { fill: var(--primary); opacity: 0.35; }
.ov2555 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2555 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2555 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2555-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2555-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2555 .move { animation: ov2555-a 4s ease-in-out infinite; }
.ov2555 .pulse { animation: ov2555-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2555 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2555" role="img" aria-label="Positions on a line with two windows covering points">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,4,5,9,11,13,14].map((v,i)=><circle key={i} cx={20+i*44} cy="60" r="9" className="hi" />)}
        <rect className="move" x="14" y="36" width="100" height="48" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">two windows of the same length</text>
      </svg>
      <p className="cap">Two windows of fixed length cover the most prizes</p>
    </div>
  )
}
