const css = `
.ov1779-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1779-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1779-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1779-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1779-d { opacity: .35; }
.ov1779-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1779-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1779-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1779-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1779-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1779-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1779-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1779-root" role="img" aria-label={"Nearest point sharing an x or y coordinate."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1779-lbl"} x={113.0} y={33.0}>{"points"}</text>
        <rect className={"ov1779-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1779-tx"} x={140.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1779-c"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1779-tx"} x={184.0} y={33.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1779-h"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1779-tx"} x={228.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1779-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1779-tx"} x={272.0} y={33.0} fontSize={13}>{"7"}</text>
      </svg>
      <p className="ov1779-cap"><b>Goal:</b> {"Nearest point sharing an x or y coordinate."}</p>
      <p className="ov1779-cap"><b>Step:</b> {"Compare distances, break ties by index."}</p>
    </div>
  )
}
