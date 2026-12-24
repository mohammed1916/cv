const css = `
.ov1704-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1704-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1704-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1704-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1704-d { opacity: .35; }
.ov1704-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1704-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1704-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1704-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1704-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1704-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1704-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1704-root" role="img" aria-label={"Do both halves have the same vowel count?"}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1704-lbl"} x={91.0} y={33.0}>{"left"}</text>
        <rect className={"ov1704-c"} x={99.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={118.0} y={33.0} fontSize={13}>{"h"}</text>
        <rect className={"ov1704-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={162.0} y={33.0} fontSize={13}>{"e"}</text>
        <rect className={"ov1704-c"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={206.0} y={33.0} fontSize={13}>{"l"}</text>
        <rect className={"ov1704-h"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={250.0} y={33.0} fontSize={13}>{"l"}</text>
        <rect className={"ov1704-c"} x={275.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={294.0} y={33.0} fontSize={13}>{"o"}</text>
        <text className={"ov1704-lbl"} x={91.0} y={83.0}>{"right"}</text>
        <rect className={"ov1704-h"} x={99.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={118.0} y={83.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1704-h"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={162.0} y={83.0} fontSize={13}>{"i"}</text>
        <rect className={"ov1704-h"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={206.0} y={83.0} fontSize={13}>{"x"}</text>
        <rect className={"ov1704-c"} x={231.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1704-tx"} x={250.0} y={83.0} fontSize={13}>{"y"}</text>
      </svg>
      <p className="ov1704-cap"><b>Goal:</b> {"Do both halves have the same vowel count?"}</p>
      <p className="ov1704-cap"><b>Step:</b> {"Count vowels in each half and compare."}</p>
    </div>
  )
}
