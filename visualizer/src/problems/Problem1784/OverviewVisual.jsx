const css = `
.ov1784-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1784-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1784-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1784-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1784-d { opacity: .35; }
.ov1784-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1784-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1784-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1784-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1784-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1784-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1784-root * { animation: none !important; } }
@keyframes ov1784-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(44.0px, 0.0px); } 66.7% { transform: translate(132.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1784-tr0 { animation: ov1784-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1784-root" role="img" aria-label={"At most one contiguous segment of ones?"}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1784-lbl"} x={113.0} y={33.0}>{"binary"}</text>
        <rect className={"ov1784-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1784-tx"} x={140.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1784-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1784-tx"} x={184.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1784-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1784-tx"} x={228.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1784-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1784-tx"} x={272.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1784-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1784-cap"><b>Goal:</b> {"At most one contiguous segment of ones?"}</p>
      <p className="ov1784-cap"><b>Step:</b> {"Count the blocks of ones."}</p>
    </div>
  )
}
