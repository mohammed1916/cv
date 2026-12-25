const css = `
.ov2532 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2532 svg { width: 100%; max-width: 420px; height: auto; }
.ov2532 .box { fill: var(--surface2); stroke: var(--border); }
.ov2532 .hi { fill: var(--primary); opacity: 0.35; }
.ov2532 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2532 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2532 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2532-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2532-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2532 .move { animation: ov2532-a 4s ease-in-out infinite; }
.ov2532 .pulse { animation: ov2532-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2532 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2532" role="img" aria-label="Workers queued at a bridge with times for each step">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        {[0,1,2].map(i=><g key={i}><rect className="box" x={20+i*40} y="20" width="32" height="22" rx="4" /><text x={36+i*40} y="31">w{i+1}</text></g>)}
        <rect className="move" x="130" y="58" width="160" height="26" rx="6" fill="var(--primary)" opacity="0.35" />
        <text className="dim" x="160" y="108">each crossing waits for the bridge</text>
      </svg>
      <p className="cap">Workers cross a bridge in a fixed queue, find the last arrival</p>
    </div>
  )
}
