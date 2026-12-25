const css = `
.ov2519 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2519 svg { width: 100%; max-width: 420px; height: auto; }
.ov2519 .box { fill: var(--surface2); stroke: var(--border); }
.ov2519 .hi { fill: var(--primary); opacity: 0.35; }
.ov2519 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2519 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2519 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2519-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2519-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2519 .move { animation: ov2519-a 4s ease-in-out infinite; }
.ov2519 .pulse { animation: ov2519-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2519 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2519" role="img" aria-label="Array with a pivot index and smaller values counted on both sides">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,3,6,5,2,3].map((v,i)=><g key={i}><rect className={i===3?"hi":"box"} x={18+i*48} y="40" width="40" height="36" rx="6" /><text x={38+i*48} y="58">{v}</text></g>)}
        <rect className="pulse" x="18" y="32" width="136" height="52" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">count smaller values left and right</text>
      </svg>
      <p className="cap">Count indices with at least k smaller values on each side</p>
    </div>
  )
}
