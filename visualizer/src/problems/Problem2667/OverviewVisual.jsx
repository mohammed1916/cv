const css = `
.ov2667 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2667 svg { width: 100%; max-width: 420px; height: auto; }
.ov2667 .box { fill: var(--surface2); stroke: var(--border); }
.ov2667 .hi { fill: var(--primary); opacity: 0.35; }
.ov2667 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2667 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2667 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2667-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2667-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2667 .move { animation: ov2667-a 4s ease-in-out infinite; }
.ov2667 .pulse { animation: ov2667-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2667 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2667" role="img" aria-label="Any input turns into the same greeting">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="40" y="36" width="90" height="34" rx="6" /><text x="85" y="53">any args</text>
        <path className="move" d="M140 53 L170 53" stroke="var(--primary)" strokeWidth="2" />
        <rect className="hi" x="190" y="36" width="100" height="34" rx="6" /><text x="240" y="53">Hello World</text>
      </svg>
      <p className="cap">Write a function that always returns Hello World</p>
    </div>
  )
}
