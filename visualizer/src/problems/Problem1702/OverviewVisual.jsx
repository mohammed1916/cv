const css = `
.ov1702-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1702-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1702-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1702-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1702-d { opacity: .35; }
.ov1702-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1702-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1702-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1702-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1702-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1702-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1702-root * { animation: none !important; } }
@keyframes ov1702-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(44.0px, 0.0px); } 66.7% { transform: translate(132.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1702-tr0 { animation: ov1702-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1702-root" role="img" aria-label={"Move zeros left to make the largest binary string."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1702-lbl"} x={91.0} y={33.0}>{"bits"}</text>
        <rect className={"ov1702-c"} x={99.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1702-tx"} x={118.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1702-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1702-tx"} x={162.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1702-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1702-tx"} x={206.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1702-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1702-tx"} x={250.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1702-h"} x={275.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1702-tx"} x={294.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1702-tr"} x={140.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1702-cap"><b>Goal:</b> {"Move zeros left to make the largest binary string."}</p>
      <p className="ov1702-cap"><b>Step:</b> {"Each 00 pair can become 10 and then 1s move right."}</p>
    </div>
  )
}
