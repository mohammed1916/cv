const css = `
.ov1766-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1766-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1766-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1766-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1766-d { opacity: .35; }
.ov1766-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1766-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1766-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1766-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1766-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1766-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1766-root * { animation: none !important; } }
@keyframes ov1766-p0 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes ov1766-p1 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
@keyframes ov1766-p4 { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1766-root" role="img" aria-label={"Nearest ancestor with a coprime value."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 180" aria-hidden="true">
        <line className={"ov1766-ln"} x1={180} y1={28} x2={100} y2={90} />
        <line className={"ov1766-ln"} x1={180} y1={28} x2={260} y2={90} />
        <line className={"ov1766-ln"} x1={100} y1={90} x2={60} y2={150} />
        <line className={"ov1766-ln"} x1={100} y1={90} x2={140} y2={150} />
        <circle className={"ov1766-h"} cx={180} cy={28} r={16} style={{ animation: "ov1766-p0 3s ease-in-out 1.2s infinite" }} />
        <text className={"ov1766-tx"} x={180} y={28}>{"6"}</text>
        <circle className={"ov1766-h"} cx={100} cy={90} r={16} style={{ animation: "ov1766-p1 3s ease-in-out 0.6s infinite" }} />
        <text className={"ov1766-tx"} x={100} y={90}>{"2"}</text>
        <circle className={"ov1766-c"} cx={260} cy={90} r={16} />
        <text className={"ov1766-tx"} x={260} y={90}>{"3"}</text>
        <circle className={"ov1766-c"} cx={60} cy={150} r={16} />
        <text className={"ov1766-tx"} x={60} y={150}>{"4"}</text>
        <circle className={"ov1766-h"} cx={140} cy={150} r={16} style={{ animation: "ov1766-p4 3s ease-in-out 0.0s infinite" }} />
        <text className={"ov1766-tx"} x={140} y={150}>{"9"}</text>
      </svg>
      <p className="ov1766-cap"><b>Goal:</b> {"Nearest ancestor with a coprime value."}</p>
      <p className="ov1766-cap"><b>Step:</b> {"Walk down keeping the stack of ancestors."}</p>
    </div>
  )
}
