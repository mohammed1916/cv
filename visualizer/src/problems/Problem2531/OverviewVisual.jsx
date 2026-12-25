const css = `
.ov2531 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2531 svg { width: 100%; max-width: 420px; height: auto; }
.ov2531 .box { fill: var(--surface2); stroke: var(--border); }
.ov2531 .hi { fill: var(--primary); opacity: 0.35; }
.ov2531 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2531 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2531 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2531-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2531-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2531 .move { animation: ov2531-a 4s ease-in-out infinite; }
.ov2531 .pulse { animation: ov2531-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2531 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2531" role="img" aria-label="Two words with one letter swap shown">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="30" y="30" width="110" height="36" rx="6" /><text x="85" y="48">abc</text>
        <rect className="box" x="180" y="30" width="110" height="36" rx="6" /><text x="235" y="48">abd</text>
        <path className="pulse" d="M140 48 L178 48" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="108">can one swap balance the letter counts</text>
      </svg>
      <p className="cap">One swap between words can make distinct-letter counts equal</p>
    </div>
  )
}
