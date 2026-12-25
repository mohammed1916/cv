const css = `
.ov2631 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2631 svg { width: 100%; max-width: 420px; height: auto; }
.ov2631 .box { fill: var(--surface2); stroke: var(--border); }
.ov2631 .hi { fill: var(--primary); opacity: 0.35; }
.ov2631 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2631 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2631 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2631-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2631-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2631 .move { animation: ov2631-a 4s ease-in-out infinite; }
.ov2631 .pulse { animation: ov2631-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2631 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2631" role="img" aria-label="Items sorted into labelled buckets">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[[0,"a"],[1,"b"],[2,"a"]].map(([i],j)=><circle key={i} cx={40+j*40} cy="30" r="12" className="box" />)}
        {["a","b"].map((k,i)=><g key={k}><rect className="hi" x={50+i*130} y="80" width="90" height="28" rx="6" /><text x={95+i*130} y="94">{"key "+k}</text></g>)}
        <text className="pulse dim" x="160" y="122">sort each item into its group</text>
      </svg>
      <p className="cap">Group items into arrays keyed by a chosen property</p>
    </div>
  )
}
