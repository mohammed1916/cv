const css = `
.ov2640 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2640 svg { width: 100%; max-width: 420px; height: auto; }
.ov2640 .box { fill: var(--surface2); stroke: var(--border); }
.ov2640 .hi { fill: var(--primary); opacity: 0.35; }
.ov2640 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2640 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2640 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2640-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2640-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2640 .move { animation: ov2640-a 4s ease-in-out infinite; }
.ov2640 .pulse { animation: ov2640-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2640 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2640" role="img" aria-label="Prefix totals with a running maximum added">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,3,2].map((v,i)=><g key={i}><rect className="box" x={40+i*80} y="36" width="60" height="34" rx="6" /><text x={70+i*80} y="53">{v}</text></g>)}
        <text className="pulse dim" x="160" y="104">each prefix adds its maximum again</text>
      </svg>
      <p className="cap">Score each prefix: its sum plus the largest value so far</p>
    </div>
  )
}
