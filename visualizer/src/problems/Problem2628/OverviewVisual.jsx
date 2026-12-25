const css = `
.ov2628 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2628 svg { width: 100%; max-width: 420px; height: auto; }
.ov2628 .box { fill: var(--surface2); stroke: var(--border); }
.ov2628 .hi { fill: var(--primary); opacity: 0.35; }
.ov2628 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2628 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2628 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2628-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2628-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2628 .move { animation: ov2628-a 4s ease-in-out infinite; }
.ov2628 .pulse { animation: ov2628-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2628 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2628" role="img" aria-label="Two objects compared key by key">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="30" y="24" width="100" height="70" rx="8" /><text x="80" y="40">{"{a, b}"}</text>
        <rect className="box" x="190" y="24" width="100" height="70" rx="8" /><text x="240" y="40">{"{b, a}"}</text>
        <line className="pulse" x1="132" y1="60" x2="188" y2="60" stroke="var(--primary)" strokeWidth="2" />
        <text className="dim" x="160" y="118">same keys and values match</text>
      </svg>
      <p className="cap">Check two JSON values are deeply equal, ignoring key order</p>
    </div>
  )
}
