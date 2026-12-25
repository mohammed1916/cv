const css = `
.ov2635 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2635 svg { width: 100%; max-width: 420px; height: auto; }
.ov2635 .box { fill: var(--surface2); stroke: var(--border); }
.ov2635 .hi { fill: var(--primary); opacity: 0.35; }
.ov2635 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2635 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2635 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2635-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2635-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2635 .move { animation: ov2635-a 4s ease-in-out infinite; }
.ov2635 .pulse { animation: ov2635-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2635 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2635" role="img" aria-label="Each value passing through a transform">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[2,3,4].map((v,i)=><g key={i}><rect className="box" x={30+i*40} y="34" width="34" height="28" rx="5" /><text x={47+i*40} y="48">{v}</text></g>)}
        <path className="move" d="M170 48 L200 48" stroke="var(--primary)" strokeWidth="2" />
        {[4,6,8].map((v,i)=><g key={i}><rect className="hi" x={210+i*36} y="34" width="30" height="28" rx="5" /><text x={225+i*36} y="48">{v}</text></g>)}
        <text className="dim" x="160" y="108">one output per input element</text>
      </svg>
      <p className="cap">Map each array element through a function</p>
    </div>
  )
}
