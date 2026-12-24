const css = `
.ov1676-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1676-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1676-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1676-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1676-d { opacity: .35; }
.ov1676-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1676-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1676-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1676-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1676-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1676-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1676-root * { animation: none !important; } }
@keyframes ov1676-p1 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes ov1676-p3 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes ov1676-p4 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1676-root" role="img" aria-label={"Find the lowest node above all targets."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 180" aria-hidden="true">
        <line className={"ov1676-ln"} x1={180} y1={28} x2={100} y2={88} />
        <line className={"ov1676-ln"} x1={180} y1={28} x2={260} y2={88} />
        <line className={"ov1676-ln"} x1={100} y1={88} x2={60} y2={146} />
        <line className={"ov1676-ln"} x1={100} y1={88} x2={140} y2={146} />
        <line className={"ov1676-ln"} x1={260} y1={88} x2={220} y2={146} />
        <line className={"ov1676-ln"} x1={260} y1={88} x2={300} y2={146} />
        <circle className={"ov1676-c"} cx={180} cy={28} r={16} />
        <text className={"ov1676-tx"} x={180} y={28}>{"3"}</text>
        <circle className={"ov1676-h"} cx={100} cy={88} r={16} style={{ animation: "ov1676-p1 3s ease-in-out 0.0s infinite" }} />
        <text className={"ov1676-tx"} x={100} y={88}>{"5"}</text>
        <circle className={"ov1676-c"} cx={260} cy={88} r={16} />
        <text className={"ov1676-tx"} x={260} y={88}>{"1"}</text>
        <circle className={"ov1676-h"} cx={60} cy={146} r={16} style={{ animation: "ov1676-p3 3s ease-in-out 0.6s infinite" }} />
        <text className={"ov1676-tx"} x={60} y={146}>{"6"}</text>
        <circle className={"ov1676-h"} cx={140} cy={146} r={16} style={{ animation: "ov1676-p4 3s ease-in-out 1.2s infinite" }} />
        <text className={"ov1676-tx"} x={140} y={146}>{"2"}</text>
        <circle className={"ov1676-c"} cx={220} cy={146} r={16} />
        <text className={"ov1676-tx"} x={220} y={146}>{"0"}</text>
        <circle className={"ov1676-c"} cx={300} cy={146} r={16} />
        <text className={"ov1676-tx"} x={300} y={146}>{"8"}</text>
      </svg>
      <p className="ov1676-cap"><b>Goal:</b> {"Find the lowest node above all targets."}</p>
      <p className="ov1676-cap"><b>Step:</b> {"Each side reports which targets lie below it."}</p>
    </div>
  )
}
