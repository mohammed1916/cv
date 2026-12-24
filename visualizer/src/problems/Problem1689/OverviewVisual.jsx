const css = `
.ov1689-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1689-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1689-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1689-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1689-d { opacity: .35; }
.ov1689-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1689-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1689-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1689-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1689-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1689-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1689-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1689-root" role="img" aria-label={"Fewest 0/1 numbers whose sum is the target."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <text className={"ov1689-lbl"} x={135.0} y={33.0}>{"row 1"}</text>
        <rect className={"ov1689-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={162.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1689-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={206.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1689-h"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={250.0} y={33.0} fontSize={13}>{"1"}</text>
        <text className={"ov1689-lbl"} x={135.0} y={83.0}>{"row 2"}</text>
        <rect className={"ov1689-c"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={162.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1689-c"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={206.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1689-c"} x={231.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={250.0} y={83.0} fontSize={13}>{"0"}</text>
        <text className={"ov1689-lbl"} x={135.0} y={133.0}>{"row 3"}</text>
        <rect className={"ov1689-c"} x={143.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={162.0} y={133.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1689-c"} x={187.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={206.0} y={133.0} fontSize={13}>{"0"}</text>
        <rect className={"ov1689-c"} x={231.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1689-tx"} x={250.0} y={133.0} fontSize={13}>{"0"}</text>
      </svg>
      <p className="ov1689-cap"><b>Goal:</b> {"Fewest 0/1 numbers whose sum is the target."}</p>
      <p className="ov1689-cap"><b>Step:</b> {"Answer is the largest digit."}</p>
    </div>
  )
}
