const css = `
.ov1871-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1871-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1871-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1871-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1871-d { opacity: .35; }
.ov1871-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1871-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1871-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1871-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1871-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1871-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1871-root * { animation: none !important; } }
@keyframes ov1871-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(126.0px, 0.0px); } 66.7% { transform: translate(252.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1871-tr0 { animation: ov1871-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1871-root" role="img" aria-label={"Reach the last index using jumps within a range."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 72" aria-hidden="true">
        <text className={"ov1871-lbl"} x={54.0} y={32.0}>{"cells"}</text>
        <rect className={"ov1871-h"} x={62.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1871-tx"} x={80.0} y={32.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1871-c"} x={104.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1871-tx"} x={122.0} y={32.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1871-c"} x={146.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1871-tx"} x={164.0} y={32.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1871-c"} x={188.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1871-tx"} x={206.0} y={32.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1871-c"} x={230.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1871-tx"} x={248.0} y={32.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1871-c"} x={272.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1871-tx"} x={290.0} y={32.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1871-h"} x={314.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1871-tx"} x={332.0} y={32.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1871-tr"} x={59.0} y={11.0} width={42} height={42} rx={8} />
      </svg>
      <p className="ov1871-cap"><b>Goal:</b> {"Reach the last index using jumps within a range."}</p>
      <p className="ov1871-cap"><b>Step:</b> {"Track which positions are reachable in the window."}</p>
    </div>
  )
}
