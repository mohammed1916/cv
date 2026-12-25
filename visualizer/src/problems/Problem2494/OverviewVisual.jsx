const css = `
.ov2494 { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov2494 svg { width: 100%; max-width: 420px; height: auto; }
.ov2494 .box { fill: var(--surface2); stroke: var(--border); }
.ov2494 .hi { fill: var(--primary); opacity: 0.35; }
.ov2494 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
.ov2494 .dim { fill: var(--text-dim); font-size: 10px; }
.ov2494 .cap { font-size: 12px; color: var(--text-dim); margin: 0; }
@keyframes ov2494-a { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(60px); } }
@keyframes ov2494-b { 0%, 100% { opacity: 0.2; } 50% { opacity: 1; } }
.ov2494 .move { animation: ov2494-a 4s ease-in-out infinite; }
.ov2494 .pulse { animation: ov2494-b 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ov2494 * { animation: none !important; } }
`
export default function OverviewVisual() {
  return (
    <div className="ov2494" role="img" aria-label="Event bars merging when they overlap">
      <style>{css}</style>
      <svg viewBox="0 0 320 130">

        <rect className="box" x="20" y="28" width="90" height="18" rx="4" /><rect className="box" x="80" y="54" width="110" height="18" rx="4" /><rect className="box" x="200" y="80" width="90" height="18" rx="4" />
        <rect className="move" x="20" y="28" width="180" height="18" rx="4" fill="var(--primary)" opacity="0.5" />
        <text className="dim" x="160" y="115">overlapping bars join into one event</text>
      </svg>
      <p className="cap">Merge overlapping events in the same hall into one span</p>
    </div>
  )
}
