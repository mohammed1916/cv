const css = `
.ov2518 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2518 svg { width: 100%; max-width: 420px; height: auto; }
.ov2518 .box { fill: var(--surface2); stroke: var(--border); }
.ov2518 .hi { fill: var(--primary); opacity: 0.35; }
.ov2518 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2518 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2518 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2518-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2518-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2518 .move { animation: ov2518-a 4s ease-in-out infinite; }
.ov2518 .pulse { animation: ov2518-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2518 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2518" role="img" aria-label="Array split into two groups with sums compared">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,3,4].map((v,i)=><rect key={i} className="box" x={30+i*40} y="24" width="34" height="28" rx="5" />)}
        <text x="60" y="38">2</text><text x="100" y="38">3</text><text x="140" y="38">4</text>
        <rect className="hi" x="190" y="24" width="96" height="28" rx="5" /><text className="pulse" x="238" y="38">group A</text>
        <rect className="box" x="190" y="66" width="96" height="28" rx="5" /><text x="238" y="80">group B</text>
        <text className="dim" x="160" y="118">both groups need a sum of at least k</text>
      </svg>
      <p className="cap">Split an array into two groups that both reach the target sum</p>
    </div>
  )
}
