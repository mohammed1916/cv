const css = `
.ov1768-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1768-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1768-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1768-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1768-d { opacity: .35; }
.ov1768-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1768-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1768-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1768-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1768-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1768-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1768-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1768-root" role="img" aria-label={"Merge two strings by alternating characters."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1768-lbl"} x={135.0} y={33.0}>{"word 1"}</text>
        <rect className={"ov1768-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1768-tx"} x={162.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1768-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1768-tx"} x={206.0} y={33.0} fontSize={13}>{"c"}</text>
        <rect className={"ov1768-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1768-tx"} x={250.0} y={33.0} fontSize={13}>{"e"}</text>
        <text className={"ov1768-lbl"} x={135.0} y={83.0}>{"word 2"}</text>
        <rect className={"ov1768-h"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1768-tx"} x={162.0} y={83.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1768-h"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1768-tx"} x={206.0} y={83.0} fontSize={13}>{"d"}</text>
        <rect className={"ov1768-c"} x={231.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1768-tx"} x={250.0} y={83.0} fontSize={13}>{"f"}</text>
      </svg>
      <p className="ov1768-cap"><b>Goal:</b> {"Merge two strings by alternating characters."}</p>
      <p className="ov1768-cap"><b>Step:</b> {"Take one character from each word in turn."}</p>
    </div>
  )
}
