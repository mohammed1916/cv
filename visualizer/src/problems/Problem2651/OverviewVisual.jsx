const css = `
.ov2651 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2651 svg { width: 100%; max-width: 420px; height: auto; }
.ov2651 .box { fill: var(--surface2); stroke: var(--border); }
.ov2651 .hi { fill: var(--primary); opacity: 0.35; }
.ov2651 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2651 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2651 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2651-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2651-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2651 .move { animation: ov2651-a 4s ease-in-out infinite; }
.ov2651 .pulse { animation: ov2651-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2651 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2651" role="img" aria-label="Clock face with a delay added">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <circle cx="160" cy="62" r="46" fill="none" stroke="var(--border)" strokeWidth="2" />
        <line className="move" x1="160" y1="62" x2="160" y2="28" stroke="var(--primary)" strokeWidth="3" />
        <text className="dim" x="160" y="124">add the delay, wrap at 24 hours</text>
      </svg>
      <p className="cap">Compute the delayed arrival time, wrapping past midnight</p>
    </div>
  )
}
