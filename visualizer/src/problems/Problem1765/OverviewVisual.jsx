const css = `
.ov1765-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1765-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1765-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1765-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1765-d { opacity: .35; }
.ov1765-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1765-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1765-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1765-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1765-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1765-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1765-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1765-root" role="img" aria-label={"Assign heights so neighbours differ by at most one."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <rect className={"ov1765-h"} x={114.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={133.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1765-c"} x={158.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={177.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1765-c"} x={202.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={221.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1765-c"} x={114.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={133.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1765-c"} x={158.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={177.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1765-c"} x={202.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={221.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1765-c"} x={114.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={133.0} y={133.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1765-c"} x={158.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={177.0} y={133.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1765-c"} x={202.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1765-tx"} x={221.0} y={133.0} fontSize={13}>{"1"}</text>
      </svg>
      <p className="ov1765-cap"><b>Goal:</b> {"Assign heights so neighbours differ by at most one."}</p>
      <p className="ov1765-cap"><b>Step:</b> {"Water is 0; grow outward one step at a time."}</p>
    </div>
  )
}
