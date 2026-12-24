const css = `
.ov1695-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1695-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1695-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1695-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1695-d { opacity: .35; }
.ov1695-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1695-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1695-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1695-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1695-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1695-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1695-root * { animation: none !important; } }
@keyframes ov1695-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 25.0% { transform: translate(44.0px, 0.0px); } 50.0% { transform: translate(88.0px, 0.0px); } 75.0% { transform: translate(132.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1695-tr0 { animation: ov1695-tr0 6.2s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1695-root" role="img" aria-label={"Largest sum of a run with no repeated value."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1695-lbl"} x={91.0} y={33.0}>{"nums"}</text>
        <rect className={"ov1695-c"} x={99.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1695-tx"} x={118.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1695-h"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1695-tx"} x={162.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1695-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1695-tx"} x={206.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1695-h"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1695-tx"} x={250.0} y={33.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1695-c"} x={275.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1695-tx"} x={294.0} y={33.0} fontSize={13}>{"6"}</text>
        <rect className={"ov1695-tr"} x={96.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1695-cap"><b>Goal:</b> {"Largest sum of a run with no repeated value."}</p>
      <p className="ov1695-cap"><b>Step:</b> {"Grow the window right; shrink from left on repeats."}</p>
    </div>
  )
}
