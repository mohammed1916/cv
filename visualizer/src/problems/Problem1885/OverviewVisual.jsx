const css = `
.ov1885-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1885-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1885-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1885-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1885-d { opacity: .35; }
.ov1885-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1885-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1885-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1885-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1885-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1885-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1885-root * { animation: none !important; } }

`

export default function OverviewVisual() {
  return (
    <div className="ov1885-root" role="img" aria-label={"Count index pairs where one sum beats the reversed sum."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <text className={"ov1885-lbl"} x={135.0} y={33.0}>{"nums1"}</text>
        <rect className={"ov1885-c"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1885-tx"} x={162.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1885-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1885-tx"} x={206.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1885-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1885-tx"} x={250.0} y={33.0} fontSize={13}>{"6"}</text>
        <text className={"ov1885-lbl"} x={135.0} y={83.0}>{"nums2"}</text>
        <rect className={"ov1885-c"} x={143.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1885-tx"} x={162.0} y={83.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1885-c"} x={187.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1885-tx"} x={206.0} y={83.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1885-h"} x={231.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1885-tx"} x={250.0} y={83.0} fontSize={13}>{"7"}</text>
      </svg>
      <p className="ov1885-cap"><b>Goal:</b> {"Count index pairs where one sum beats the reversed sum."}</p>
      <p className="ov1885-cap"><b>Step:</b> {"Sort and count with two pointers."}</p>
    </div>
  )
}
