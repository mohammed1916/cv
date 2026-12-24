const css = `
.ov1859-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1859-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1859-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1859-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1859-d { opacity: .35; }
.ov1859-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1859-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1859-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1859-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1859-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1859-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1859-root * { animation: none !important; } }
@keyframes ov1859-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(-88.0px, 0.0px); } 66.7% { transform: translate(-44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1859-tr0 { animation: ov1859-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1859-root" role="img" aria-label={"Restore word order from trailing digits."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1859-lbl"} x={135.0} y={33.0}>{"shuffled"}</text>
        <rect className={"ov1859-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1859-tx"} x={162.0} y={33.0} fontSize={11}>{"is2"}</text>
        <rect className={"ov1859-c"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1859-tx"} x={206.0} y={33.0} fontSize={11}>{"sentence4"}</text>
        <rect className={"ov1859-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1859-tx"} x={250.0} y={33.0} fontSize={13}>{"a1"}</text>
        <rect className={"ov1859-tr"} x={228.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1859-cap"><b>Goal:</b> {"Restore word order from trailing digits."}</p>
      <p className="ov1859-cap"><b>Step:</b> {"Place each word at its index."}</p>
    </div>
  )
}
