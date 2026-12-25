const css = `
.ov2621 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2621 svg { width: 100%; max-width: 420px; height: auto; }
.ov2621 .box { fill: var(--surface2); stroke: var(--border); }
.ov2621 .hi { fill: var(--primary); opacity: 0.35; }
.ov2621 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2621 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2621 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2621-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2621-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2621 .move { animation: ov2621-a 4s ease-in-out infinite; }
.ov2621 .pulse { animation: ov2621-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2621 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2621" role="img" aria-label="Timeline with a wait before the next step">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="30" y="50" width="260" height="20" rx="8" /><rect className="move" x="30" y="50" width="30" height="20" rx="8" fill="var(--primary)" />
        <text className="dim" x="160" y="100">resolve after the delay</text>
      </svg>
      <p className="cap">Sleep for a number of milliseconds using a promise</p>
    </div>
  )
}
