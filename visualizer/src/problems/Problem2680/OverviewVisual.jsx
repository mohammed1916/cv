const css = `
.ov2680 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2680 svg { width: 100%; max-width: 420px; height: auto; }
.ov2680 .box { fill: var(--surface2); stroke: var(--border); }
.ov2680 .hi { fill: var(--primary); opacity: 0.35; }
.ov2680 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2680 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2680 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2680-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2680-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2680 .move { animation: ov2680-a 4s ease-in-out infinite; }
.ov2680 .pulse { animation: ov2680-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2680 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2680" role="img" aria-label="Numbers with one doubled to set new bits">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[12,9].map((v,i)=><g key={i}><rect className="box" x={60+i*100} y="30" width="60" height="34" rx="6" /><text x={90+i*100} y="47">{v}</text></g>)}
        <text className="pulse" x="160" y="90">double, then OR everything</text>
        <text className="dim" x="160" y="116">the best one to double gives the most bits</text>
      </svg>
      <p className="cap">Maximum OR after doubling one element up to k times</p>
    </div>
  )
}
