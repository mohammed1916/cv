const css = `
.ov2584 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2584 svg { width: 100%; max-width: 420px; height: auto; }
.ov2584 .box { fill: var(--surface2); stroke: var(--border); }
.ov2584 .hi { fill: var(--primary); opacity: 0.35; }
.ov2584 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2584 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2584 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2584-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2584-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2584 .move { animation: ov2584-a 4s ease-in-out infinite; }
.ov2584 .pulse { animation: ov2584-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2584 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2584" role="img" aria-label="Array with a split point and prefix and suffix products">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,3,5,4].map((v,i)=><g key={i}><rect className={i<=1?"hi":"box"} x={22+i*72} y="40" width="56" height="34" rx="6" /><text x={50+i*72} y="57">{v}</text></g>)}
        <line className="pulse" x1="132" y1="28" x2="132" y2="86" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="112">first split with coprime products</text>
      </svg>
      <p className="cap">Find the earliest split where prefix and suffix products share no factor</p>
    </div>
  )
}
