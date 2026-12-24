const css = `
.ov1869-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1869-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1869-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1869-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1869-d { opacity: .35; }
.ov1869-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1869-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1869-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1869-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1869-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1869-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1869-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1869-root" role="img" aria-label={"Is the longest run of ones strictly longer than zeros?"}>
      <style>{css}</style>
      <svg viewBox="0 0 360 72" aria-hidden="true">
        <text className={"ov1869-lbl"} x={54.0} y={32.0}>{"bits"}</text>
        <rect className={"ov1869-h"} x={62.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1869-tx"} x={80.0} y={32.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1869-h"} x={104.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1869-tx"} x={122.0} y={32.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1869-c"} x={146.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1869-tx"} x={164.0} y={32.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1869-c"} x={188.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1869-tx"} x={206.0} y={32.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1869-h"} x={230.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1869-tx"} x={248.0} y={32.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1869-h"} x={272.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1869-tx"} x={290.0} y={32.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1869-h"} x={314.0} y={14.0} width={36} height={36} rx={6} />
        <text className={"ov1869-tx"} x={332.0} y={32.0} fontSize={13}>{"1"}</text>
      </svg>
      <p className="ov1869-cap"><b>Goal:</b> {"Is the longest run of ones strictly longer than zeros?"}</p>
      <p className="ov1869-cap"><b>Step:</b> {"Compare the longest run of each."}</p>
    </div>
  )
}
