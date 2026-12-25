const css = `
.ov2557 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2557 svg { width: 100%; max-width: 420px; height: auto; }
.ov2557 .box { fill: var(--surface2); stroke: var(--border); }
.ov2557 .hi { fill: var(--primary); opacity: 0.35; }
.ov2557 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2557 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2557 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2557-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2557-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2557 .move { animation: ov2557-a 4s ease-in-out infinite; }
.ov2557 .pulse { animation: ov2557-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2557 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2557" role="img" aria-label="Large number line with banned values removed and a sum cap">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="20" y1="66" x2="300" y2="66" stroke="var(--border)" strokeWidth="2" />
        {[1,4,6].map(v=><g key={v}><circle cx={30+v*14} cy="66" r="8" fill="var(--text-dim)" /><text x={30+v*14} y="84">x</text></g>)}
        <text className="pulse dim" x="160" y="108">greedy pick of the smallest allowed values</text>
      </svg>
      <p className="cap">Choose integers from 1 to a large n, skipping banned values, within a sum</p>
    </div>
  )
}
