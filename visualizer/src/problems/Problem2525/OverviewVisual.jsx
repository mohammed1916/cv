const css = `
.ov2525 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2525 svg { width: 100%; max-width: 420px; height: auto; }
.ov2525 .box { fill: var(--surface2); stroke: var(--border); }
.ov2525 .hi { fill: var(--primary); opacity: 0.35; }
.ov2525 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2525 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2525 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2525-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2525-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2525 .move { animation: ov2525-a 4s ease-in-out infinite; }
.ov2525 .pulse { animation: ov2525-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2525 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2525" role="img" aria-label="Box dimensions compared to two limits">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="40" y="30" width="80" height="60" rx="4" /><text x="80" y="60">box</text>
        <rect className="hi" x="170" y="30" width="110" height="26" rx="6" /><text x="225" y="43">bulky check</text>
        <rect className="hi" x="170" y="64" width="110" height="26" rx="6" /><text x="225" y="77">heavy check</text>
        <text className="pulse dim" x="160" y="118">two checks give one of four labels</text>
      </svg>
      <p className="cap">Classify a box as bulky, heavy, both or neither</p>
    </div>
  )
}
