const css = `
.ov2607 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2607 svg { width: 100%; max-width: 420px; height: auto; }
.ov2607 .box { fill: var(--surface2); stroke: var(--border); }
.ov2607 .hi { fill: var(--primary); opacity: 0.35; }
.ov2607 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2607 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2607 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2607-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2607-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2607 .move { animation: ov2607-a 4s ease-in-out infinite; }
.ov2607 .pulse { animation: ov2607-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2607 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2607" role="img" aria-label="Array with windows adjusted to the same total">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,4,1,3].map((v,i)=><g key={i}><rect className={i<2?"hi":"box"} x={40+i*60} y="40" width="48" height="34" rx="6" /><text x={64+i*60} y="57">{v}</text></g>)}
        <rect className="pulse" x="36" y="32" width="108" height="50" rx="8" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="110">each window sum should match</text>
      </svg>
      <p className="cap">Make all length-k window sums equal with fewest unit changes</p>
    </div>
  )
}
