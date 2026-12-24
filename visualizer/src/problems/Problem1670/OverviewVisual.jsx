const css = `
.ov1670-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1670-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1670-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1670-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1670-d { opacity: .35; }
.ov1670-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1670-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1670-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1670-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1670-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1670-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1670-root * { animation: none !important; } }
@keyframes ov1670-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(44.0px, 0.0px); } 66.7% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1670-tr0 { animation: ov1670-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1670-root" role="img" aria-label={"Front, middle and back ops stay O(1)."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1670-lbl"} x={91.0} y={33.0}>{"queue"}</text>
        <rect className={"ov1670-c"} x={99.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1670-tx"} x={118.0} y={33.0} fontSize={13}>{"f1"}</text>
        <rect className={"ov1670-c"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1670-tx"} x={162.0} y={33.0} fontSize={13}>{"f2"}</text>
        <rect className={"ov1670-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1670-tx"} x={206.0} y={33.0} fontSize={13}>{"m"}</text>
        <rect className={"ov1670-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1670-tx"} x={250.0} y={33.0} fontSize={13}>{"b1"}</text>
        <rect className={"ov1670-c"} x={275.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1670-tx"} x={294.0} y={33.0} fontSize={13}>{"b2"}</text>
        <rect className={"ov1670-tr"} x={140.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1670-cap"><b>Goal:</b> {"Front, middle and back ops stay O(1)."}</p>
      <p className="ov1670-cap"><b>Step:</b> {"Move one item across the middle to rebalance."}</p>
    </div>
  )
}
