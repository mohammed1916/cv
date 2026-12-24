const css = `
.ov1738-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1738-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1738-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1738-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1738-d { opacity: .35; }
.ov1738-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1738-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1738-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1738-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1738-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1738-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1738-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1738-root" role="img" aria-label={"Find the kth largest XOR of corner rectangles."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <rect className={"ov1738-c"} x={136.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1738-tx"} x={155.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1738-c"} x={180.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1738-tx"} x={199.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1738-c"} x={136.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1738-tx"} x={155.0} y={83.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1738-h"} x={180.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1738-tx"} x={199.0} y={83.0} fontSize={13}>{"4"}</text>
      </svg>
      <p className="ov1738-cap"><b>Goal:</b> {"Find the kth largest XOR of corner rectangles."}</p>
      <p className="ov1738-cap"><b>Step:</b> {"Prefix XOR each cell, then sort the values."}</p>
    </div>
  )
}
