const css = `
.ov1791-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1791-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1791-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1791-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1791-d { opacity: .35; }
.ov1791-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1791-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1791-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1791-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1791-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1791-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1791-root * { animation: none !important; } }
@keyframes ov1791-p0 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1791-root" role="img" aria-label={"Find the centre of a star graph."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 180" aria-hidden="true">
        <line className={"ov1791-ln"} x1={180} y1={50} x2={80} y2={130} />
        <line className={"ov1791-ln"} x1={180} y1={50} x2={140} y2={140} />
        <line className={"ov1791-ln"} x1={180} y1={50} x2={230} y2={140} />
        <line className={"ov1791-ln"} x1={180} y1={50} x2={290} y2={130} />
        <circle className={"ov1791-h"} cx={180} cy={50} r={16} style={{ animation: "ov1791-p0 3s ease-in-out 0.0s infinite" }} />
        <text className={"ov1791-tx"} x={180} y={50}>{"c"}</text>
        <circle className={"ov1791-c"} cx={80} cy={130} r={16} />
        <text className={"ov1791-tx"} x={80} y={130}>{"1"}</text>
        <circle className={"ov1791-c"} cx={140} cy={140} r={16} />
        <text className={"ov1791-tx"} x={140} y={140}>{"2"}</text>
        <circle className={"ov1791-c"} cx={230} cy={140} r={16} />
        <text className={"ov1791-tx"} x={230} y={140}>{"3"}</text>
        <circle className={"ov1791-c"} cx={290} cy={130} r={16} />
        <text className={"ov1791-tx"} x={290} y={130}>{"4"}</text>
      </svg>
      <p className="ov1791-cap"><b>Goal:</b> {"Find the centre of a star graph."}</p>
      <p className="ov1791-cap"><b>Step:</b> {"The node that appears in every edge."}</p>
    </div>
  )
}
