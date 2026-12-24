const css = `
.ov1710-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1710-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1710-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1710-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1710-d { opacity: .35; }
.ov1710-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1710-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1710-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1710-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1710-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1710-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1710-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1710-root" role="img" aria-label={"Load the most units into the truck capacity."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1710-lbl"} x={135.0} y={33.0}>{"boxes"}</text>
        <rect className={"ov1710-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1710-tx"} x={162.0} y={33.0} fontSize={11}>{"5 x3"}</text>
        <rect className={"ov1710-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1710-tx"} x={206.0} y={33.0} fontSize={11}>{"4 x2"}</text>
        <rect className={"ov1710-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1710-tx"} x={250.0} y={33.0} fontSize={11}>{"3 x1"}</text>
      </svg>
      <p className="ov1710-cap"><b>Goal:</b> {"Load the most units into the truck capacity."}</p>
      <p className="ov1710-cap"><b>Step:</b> {"Sort by units per box and take greedily."}</p>
    </div>
  )
}
