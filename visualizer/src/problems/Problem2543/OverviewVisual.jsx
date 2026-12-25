const css = `
.ov2543 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2543 svg { width: 100%; max-width: 420px; height: auto; }
.ov2543 .box { fill: var(--surface2); stroke: var(--border); }
.ov2543 .hi { fill: var(--primary); opacity: 0.35; }
.ov2543 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2543 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2543 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2543-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2543-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2543 .move { animation: ov2543-a 4s ease-in-out infinite; }
.ov2543 .pulse { animation: ov2543-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2543 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2543" role="img" aria-label="Path of moves on a grid towards a target">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <circle cx="50" cy="90" r="10" className="hi" /><text x="50" y="90">s</text>
        <circle cx="270" cy="30" r="10" className="box" /><text x="270" y="30">t</text>
        <path className="pulse" d="M50 90 L110 90 L110 60 L200 60 L200 30 L270 30" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="4 3" />
        <text className="dim" x="160" y="120">reachable if the moves can get there</text>
      </svg>
      <p className="cap">Can you reach the target point from the start</p>
    </div>
  )
}
