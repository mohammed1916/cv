const css = `
.ov2568 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2568 svg { width: 100%; max-width: 420px; height: auto; }
.ov2568 .box { fill: var(--surface2); stroke: var(--border); }
.ov2568 .hi { fill: var(--primary); opacity: 0.35; }
.ov2568 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2568 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2568 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2568-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2568-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2568 .move { animation: ov2568-a 4s ease-in-out infinite; }
.ov2568 .pulse { animation: ov2568-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2568 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2568" role="img" aria-label="Bits set by subset OR, first missing bit marked">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2,3,4].map(i=><g key={i}><rect className={i===3?"hi":"box"} x={40+i*50} y="40" width="40" height="34" rx="6" /><text x={60+i*50} y="57">{"2^"+i}</text></g>)}
        <text className="pulse dim" x="160" y="104">first power of two that cannot be built</text>
      </svg>
      <p className="cap">Find the smallest power of two no subset of nums can OR to</p>
    </div>
  )
}
