const css = `
.ov1740-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1740-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1740-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1740-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1740-d { opacity: .35; }
.ov1740-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1740-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1740-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1740-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1740-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1740-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1740-root * { animation: none !important; } }
@keyframes ov1740-p1 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes ov1740-p3 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes ov1740-p4 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1740-root" role="img" aria-label={"Count edges between two nodes in a binary tree."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 180" aria-hidden="true">
        <line className={"ov1740-ln"} x1={180} y1={28} x2={100} y2={90} />
        <line className={"ov1740-ln"} x1={180} y1={28} x2={260} y2={90} />
        <line className={"ov1740-ln"} x1={100} y1={90} x2={60} y2={150} />
        <line className={"ov1740-ln"} x1={100} y1={90} x2={140} y2={150} />
        <circle className={"ov1740-c"} cx={180} cy={28} r={16} />
        <text className={"ov1740-tx"} x={180} y={28}>{"3"}</text>
        <circle className={"ov1740-h"} cx={100} cy={90} r={16} style={{ animation: "ov1740-p1 3s ease-in-out 0.6s infinite" }} />
        <text className={"ov1740-tx"} x={100} y={90}>{"5"}</text>
        <circle className={"ov1740-c"} cx={260} cy={90} r={16} />
        <text className={"ov1740-tx"} x={260} y={90}>{"1"}</text>
        <circle className={"ov1740-h"} cx={60} cy={150} r={16} style={{ animation: "ov1740-p3 3s ease-in-out 0.0s infinite" }} />
        <text className={"ov1740-tx"} x={60} y={150}>{"6"}</text>
        <circle className={"ov1740-h"} cx={140} cy={150} r={16} style={{ animation: "ov1740-p4 3s ease-in-out 1.2s infinite" }} />
        <text className={"ov1740-tx"} x={140} y={150}>{"2"}</text>
      </svg>
      <p className="ov1740-cap"><b>Goal:</b> {"Count edges between two nodes in a binary tree."}</p>
      <p className="ov1740-cap"><b>Step:</b> {"Depth of p plus depth of q minus twice the common ancestor depth."}</p>
    </div>
  )
}
