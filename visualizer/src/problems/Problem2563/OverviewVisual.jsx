const css = `
.ov2563 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2563 svg { width: 100%; max-width: 420px; height: auto; }
.ov2563 .box { fill: var(--surface2); stroke: var(--border); }
.ov2563 .hi { fill: var(--primary); opacity: 0.35; }
.ov2563 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2563 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2563 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2563-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2563-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2563 .move { animation: ov2563-a 4s ease-in-out infinite; }
.ov2563 .pulse { animation: ov2563-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2563 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2563" role="img" aria-label="Pairs of values checked against bounds">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="30" y="30" width="260" height="30" rx="6" /><text x="160" y="45">lower bound  to  upper bound</text>
        <rect className="move" x="36" y="70" width="60" height="30" rx="6" fill="var(--primary)" opacity="0.35" />
        <text className="dim" x="160" y="118">count sums that land in the range</text>
      </svg>
      <p className="cap">Count pairs whose sum falls between a lower and upper bound</p>
    </div>
  )
}
