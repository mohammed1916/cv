const css = `
.ov1727-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1727-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1727-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1727-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1727-d { opacity: .35; }
.ov1727-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1727-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1727-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1727-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1727-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1727-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1727-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1727-root" role="img" aria-label={"Largest all-ones block when columns can be reordered."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <rect className={"ov1727-h"} x={114.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={133.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1727-c"} x={158.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={177.0} y={33.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1727-c"} x={202.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={221.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1727-h"} x={114.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={133.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1727-c"} x={158.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={177.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1727-c"} x={202.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={221.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1727-h"} x={114.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={133.0} y={133.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1727-c"} x={158.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={177.0} y={133.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1727-c"} x={202.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1727-tx"} x={221.0} y={133.0} fontSize={13}>{"0"}</text>
      </svg>
      <p className="ov1727-cap"><b>Goal:</b> {"Largest all-ones block when columns can be reordered."}</p>
      <p className="ov1727-cap"><b>Step:</b> {"Sort column heights per row and track area."}</p>
    </div>
  )
}
