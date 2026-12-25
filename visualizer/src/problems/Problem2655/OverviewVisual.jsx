const css = `
.ov2655 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2655 svg { width: 100%; max-width: 420px; height: auto; }
.ov2655 .box { fill: var(--surface2); stroke: var(--border); }
.ov2655 .hi { fill: var(--primary); opacity: 0.35; }
.ov2655 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2655 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2655 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2655-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2655-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2655 .move { animation: ov2655-a 4s ease-in-out infinite; }
.ov2655 .pulse { animation: ov2655-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2655 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2655" role="img" aria-label="Number line with covered intervals and gaps">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <line x1="20" y1="64" x2="300" y2="64" stroke="var(--border)" strokeWidth="2" />
        <rect className="box" x="60" y="54" width="60" height="20" rx="4" /><rect className="box" x="170" y="54" width="30" height="20" rx="4" />
        <rect className="hi" x="230" y="34" width="0" height="0" />
        <rect className="pulse" x="130" y="50" width="34" height="28" rx="4" fill="var(--primary)" />
        <text className="dim" x="160" y="108">unlit stretches are the answer</text>
      </svg>
      <p className="cap">Find maximal gaps not covered by any interval</p>
    </div>
  )
}
