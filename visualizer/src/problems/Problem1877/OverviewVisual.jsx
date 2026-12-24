const css = `
.ov1877-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1877-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1877-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1877-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1877-d { opacity: .35; }
.ov1877-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1877-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1877-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1877-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1877-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1877-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1877-root * { animation: none !important; } }
@keyframes ov1877-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(132.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1877-tr0 { animation: ov1877-tr0 3.4s linear infinite; }
@keyframes ov1877-tr1 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1877-tr1 { animation: ov1877-tr1 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1877-root" role="img" aria-label={"Pair values to minimise the largest pair sum."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1877-lbl"} x={113.0} y={33.0}>{"sorted"}</text>
        <rect className={"ov1877-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1877-tx"} x={140.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1877-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1877-tx"} x={184.0} y={33.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1877-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1877-tx"} x={228.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1877-h"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1877-tx"} x={272.0} y={33.0} fontSize={13}>{"6"}</text>
        <rect className={"ov1877-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
        <rect className={"ov1877-tr"} x={162.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1877-cap"><b>Goal:</b> {"Pair values to minimise the largest pair sum."}</p>
      <p className="ov1877-cap"><b>Step:</b> {"Pair smallest with largest."}</p>
    </div>
  )
}
