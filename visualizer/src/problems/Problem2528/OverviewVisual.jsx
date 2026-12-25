const css = `
.ov2528 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2528 svg { width: 100%; max-width: 420px; height: auto; }
.ov2528 .box { fill: var(--surface2); stroke: var(--border); }
.ov2528 .hi { fill: var(--primary); opacity: 0.35; }
.ov2528 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2528 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2528 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2528-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2528-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2528 .move { animation: ov2528-a 4s ease-in-out infinite; }
.ov2528 .pulse { animation: ov2528-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2528 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2528" role="img" aria-label="Cities on a line where stations raise the minimum power">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[1,3,0,2,4].map((v,i)=><g key={i}><rect className={v===0?"hi":"box"} x={22+i*58} y="46" width="48" height="36" rx="6" /><text x={46+i*58} y="64">{v}</text></g>)}
        <rect className="pulse" x="22" y="26" width="48" height="18" rx="4" fill="var(--primary)" opacity="0.5" />
        <text className="dim" x="160" y="112">raise the minimum power by adding stations</text>
      </svg>
      <p className="cap">Place k new stations to lift the weakest city</p>
    </div>
  )
}
