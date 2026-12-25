const css = `
.ov2591 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2591 svg { width: 100%; max-width: 420px; height: auto; }
.ov2591 .box { fill: var(--surface2); stroke: var(--border); }
.ov2591 .hi { fill: var(--primary); opacity: 0.35; }
.ov2591 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2591 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2591 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2591-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2591-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2591 .move { animation: ov2591-a 4s ease-in-out infinite; }
.ov2591 .pulse { animation: ov2591-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2591 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2591" role="img" aria-label="Coins handed out with a check on each child">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[8,8,8,4].map((v,i)=><g key={i}><circle cx={44+i*70} cy="54" r="18" className={v===4?"hi":"box"} /><text x={44+i*70} y="54">{"$"+v}</text></g>)}
        <text className="pulse dim" x="160" y="110">avoid a child holding exactly four</text>
      </svg>
      <p className="cap">Give each child a dollar, eight dollars each, no child with exactly four</p>
    </div>
  )
}
