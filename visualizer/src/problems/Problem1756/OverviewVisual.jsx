const css = `
.ov1756-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1756-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1756-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1756-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1756-d { opacity: .35; }
.ov1756-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1756-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1756-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1756-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1756-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1756-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1756-root * { animation: none !important; } }
@keyframes ov1756-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(44.0px, 0.0px); } 66.7% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1756-tr0 { animation: ov1756-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1756-root" role="img" aria-label={"Fetch an item and move it to the back."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1756-lbl"} x={113.0} y={33.0}>{"queue"}</text>
        <rect className={"ov1756-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1756-tx"} x={140.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1756-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1756-tx"} x={184.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1756-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1756-tx"} x={228.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1756-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1756-tx"} x={272.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1756-tr"} x={162.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1756-cap"><b>Goal:</b> {"Fetch an item and move it to the back."}</p>
      <p className="ov1756-cap"><b>Step:</b> {"Remove from its position and append it."}</p>
    </div>
  )
}
