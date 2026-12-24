const css = `
.ov1769-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1769-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1769-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1769-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1769-d { opacity: .35; }
.ov1769-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1769-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1769-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1769-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1769-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1769-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1769-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1769-root" role="img" aria-label={"Moves needed to gather all balls into each box."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1769-lbl"} x={113.0} y={33.0}>{"balls"}</text>
        <rect className={"ov1769-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1769-tx"} x={140.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1769-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1769-tx"} x={184.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1769-h"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1769-tx"} x={228.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1769-h"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1769-tx"} x={272.0} y={33.0} fontSize={13}>{"1"}</text>
      </svg>
      <p className="ov1769-cap"><b>Goal:</b> {"Moves needed to gather all balls into each box."}</p>
      <p className="ov1769-cap"><b>Step:</b> {"Sum distances from the left and right sides."}</p>
    </div>
  )
}
