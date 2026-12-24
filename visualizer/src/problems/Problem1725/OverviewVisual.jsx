const css = `
.ov1725-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1725-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1725-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1725-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1725-d { opacity: .35; }
.ov1725-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1725-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1725-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1725-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1725-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1725-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1725-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1725-root" role="img" aria-label={"Count rectangles that give the largest square."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <text className={"ov1725-lbl"} x={157.0} y={33.0}>{"rect 1"}</text>
        <rect className={"ov1725-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1725-tx"} x={184.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1725-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1725-tx"} x={228.0} y={33.0} fontSize={13}>{"6"}</text>
        <text className={"ov1725-lbl"} x={157.0} y={83.0}>{"rect 2"}</text>
        <rect className={"ov1725-h"} x={165.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1725-tx"} x={184.0} y={83.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1725-c"} x={209.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1725-tx"} x={228.0} y={83.0} fontSize={13}>{"8"}</text>
        <text className={"ov1725-lbl"} x={157.0} y={133.0}>{"rect 3"}</text>
        <rect className={"ov1725-h"} x={165.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1725-tx"} x={184.0} y={133.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1725-c"} x={209.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1725-tx"} x={228.0} y={133.0} fontSize={13}>{"2"}</text>
      </svg>
      <p className="ov1725-cap"><b>Goal:</b> {"Count rectangles that give the largest square."}</p>
      <p className="ov1725-cap"><b>Step:</b> {"Side of each square is the smaller edge."}</p>
    </div>
  )
}
