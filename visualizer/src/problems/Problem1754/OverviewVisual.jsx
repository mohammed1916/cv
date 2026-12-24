const css = `
.ov1754-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1754-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1754-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1754-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1754-d { opacity: .35; }
.ov1754-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1754-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1754-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1754-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1754-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1754-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1754-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1754-root" role="img" aria-label={"Build the greatest merge keeping each word order."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1754-lbl"} x={135.0} y={33.0}>{"word 1"}</text>
        <rect className={"ov1754-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1754-tx"} x={162.0} y={33.0} fontSize={13}>{"c"}</text>
        <rect className={"ov1754-c"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1754-tx"} x={206.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1754-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1754-tx"} x={250.0} y={33.0} fontSize={13}>{"b"}</text>
        <text className={"ov1754-lbl"} x={135.0} y={83.0}>{"word 2"}</text>
        <rect className={"ov1754-h"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1754-tx"} x={162.0} y={83.0} fontSize={13}>{"d"}</text>
        <rect className={"ov1754-c"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1754-tx"} x={206.0} y={83.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1754-c"} x={231.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1754-tx"} x={250.0} y={83.0} fontSize={13}>{"x"}</text>
      </svg>
      <p className="ov1754-cap"><b>Goal:</b> {"Build the greatest merge keeping each word order."}</p>
      <p className="ov1754-cap"><b>Step:</b> {"Take from the word whose remaining suffix is larger."}</p>
    </div>
  )
}
