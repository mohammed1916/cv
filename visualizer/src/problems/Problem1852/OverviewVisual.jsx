const css = `
.ov1852-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1852-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1852-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1852-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1852-d { opacity: .35; }
.ov1852-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1852-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1852-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1852-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1852-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1852-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1852-root * { animation: none !important; } }
@keyframes ov1852-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1852-tr0 { animation: ov1852-tr0 3.4s linear infinite; }
@keyframes ov1852-tr1 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1852-tr1 { animation: ov1852-tr1 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1852-root" role="img" aria-label={"Count distinct values in each window."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1852-lbl"} x={91.0} y={33.0}>{"nums"}</text>
        <rect className={"ov1852-h"} x={99.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1852-tx"} x={118.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1852-c"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1852-tx"} x={162.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1852-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1852-tx"} x={206.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1852-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1852-tx"} x={250.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1852-c"} x={275.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1852-tx"} x={294.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1852-tr"} x={96.0} y={11.0} width={44} height={44} rx={8} />
        <rect className={"ov1852-tr"} x={140.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1852-cap"><b>Goal:</b> {"Count distinct values in each window."}</p>
      <p className="ov1852-cap"><b>Step:</b> {"Slide the window and update counts."}</p>
    </div>
  )
}
