const css = `
.ov2664 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2664 svg { width: 100%; max-width: 420px; height: auto; }
.ov2664 .box { fill: var(--surface2); stroke: var(--border); }
.ov2664 .hi { fill: var(--primary); opacity: 0.35; }
.ov2664 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2664 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2664 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2664-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2664-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2664 .move { animation: ov2664-a 4s ease-in-out infinite; }
.ov2664 .pulse { animation: ov2664-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2664 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2664" role="img" aria-label="Knight path visiting each board square">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=><rect key={r+"-"+c} className={(r*5+c)%3===0?"hi":"box"} x={40+c*34} y={6+r*24} width="30" height="20" rx="3" />))}
        <path className="pulse" d="M55 16 L121 64 L189 40" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="128">each square visited exactly once</text>
      </svg>
      <p className="cap">Find a knight's tour that visits every square once</p>
    </div>
  )
}
