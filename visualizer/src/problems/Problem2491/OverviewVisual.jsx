const css = `
.ov2491 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2491 svg { width: 100%; max-width: 420px; height: auto; }
.ov2491 .box { fill: var(--surface2); stroke: var(--border); }
.ov2491 .hi { fill: var(--primary); opacity: 0.35; }
.ov2491 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2491 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2491 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2491-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2491-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2491 .move { animation: ov2491-a 4s ease-in-out infinite; }
.ov2491 .pulse { animation: ov2491-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2491 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2491" role="img" aria-label="Sorted skill values paired from both ends">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,2,3,5,6,8].map((v,i)=><g key={i}><rect className="box" x={18+i*48} y="46" width="40" height="34" rx="6" /><text x={38+i*48} y="63">{v}</text></g>)}
        <path className="pulse" d="M38 36 Q 110 6 182 36 M 278 36 Q 230 6 182 36" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">smallest with largest, equal sums</text>
      </svg>
      <p className="cap">Pair players so every team has equal total skill</p>
    </div>
  )
}
