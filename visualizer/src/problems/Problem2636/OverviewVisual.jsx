const css = `
.ov2636 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2636 svg { width: 100%; max-width: 420px; height: auto; }
.ov2636 .box { fill: var(--surface2); stroke: var(--border); }
.ov2636 .hi { fill: var(--primary); opacity: 0.35; }
.ov2636 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2636 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2636 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2636-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2636-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2636 .move { animation: ov2636-a 4s ease-in-out infinite; }
.ov2636 .pulse { animation: ov2636-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2636 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2636" role="img" aria-label="Task bars running in limited parallel lanes">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[0,40],[0,30],[50,30],[70,40]].map(([s,w],i)=><rect key={i} className={i<2?"hi":"box"} x={30+s*2} y={24+(i%2)*40} width={w*2} height="28" rx="5" />)}
        <text className="pulse dim" x="160" y="122">at most a fixed number in flight</text>
      </svg>
      <p className="cap">Run async tasks with a cap on how many run at once</p>
    </div>
  )
}
