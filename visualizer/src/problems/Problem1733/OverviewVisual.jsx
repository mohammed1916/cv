const css = `
.ov1733-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1733-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1733-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1733-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1733-d { opacity: .35; }
.ov1733-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1733-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1733-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1733-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1733-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1733-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1733-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1733-root" role="img" aria-label={"Teach one language to the fewest users."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <text className={"ov1733-lbl"} x={157.0} y={33.0}>{"friend 1"}</text>
        <rect className={"ov1733-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1733-tx"} x={184.0} y={33.0} fontSize={13}>{"L1"}</text>
        <rect className={"ov1733-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1733-tx"} x={228.0} y={33.0} fontSize={13}>{"L2"}</text>
        <text className={"ov1733-lbl"} x={157.0} y={83.0}>{"friend 2"}</text>
        <rect className={"ov1733-c"} x={165.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1733-tx"} x={184.0} y={83.0} fontSize={13}>{"L2"}</text>
        <text className={"ov1733-lbl"} x={157.0} y={133.0}>{"friend 3"}</text>
        <rect className={"ov1733-c"} x={165.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1733-tx"} x={184.0} y={133.0} fontSize={13}>{"L1"}</text>
      </svg>
      <p className="ov1733-cap"><b>Goal:</b> {"Teach one language to the fewest users."}</p>
      <p className="ov1733-cap"><b>Step:</b> {"Find friendships with no shared language and pick the best."}</p>
    </div>
  )
}
