const css = `
.ov2604 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2604 svg { width: 100%; max-width: 420px; height: auto; }
.ov2604 .box { fill: var(--surface2); stroke: var(--border); }
.ov2604 .hi { fill: var(--primary); opacity: 0.35; }
.ov2604 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2604 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2604 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2604-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2604-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2604 .move { animation: ov2604-a 4s ease-in-out infinite; }
.ov2604 .pulse { animation: ov2604-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2604 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2604" role="img" aria-label="Grains on a line with hens nearby">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,5,10,12].map((g,i)=><circle key={i} cx={20+i*60} cy="56" r="8" className="hi" />)}
        {[[3,1],[8,2]].map(([h],i)=><rect key={i} className="box" x={h*16} y="18" width="18" height="18" rx="4" />)}
        <text className="pulse dim" x="160" y="104">each hen eats grains within reach</text>
      </svg>
      <p className="cap">Find the minimum time to eat all grains with hens' energy</p>
    </div>
  )
}
