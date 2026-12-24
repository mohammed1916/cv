const css = `
.ov1810-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1810-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1810-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1810-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1810-d { opacity: .35; }
.ov1810-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1810-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1810-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1810-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1810-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1810-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1810-root * { animation: none !important; } }
@keyframes ov1810-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 25.0% { transform: translate(0.0px, 50.0px); } 50.0% { transform: translate(44.0px, 50.0px); } 75.0% { transform: translate(88.0px, 50.0px); } 100% { transform: translate(0px, 0px); } }
.ov1810-tr0 { animation: ov1810-tr0 6.2s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1810-root" role="img" aria-label={"Cheapest path when costs are learned by stepping."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 124" aria-hidden="true">
        <rect className={"ov1810-c"} x={114.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1810-tx"} x={133.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1810-c"} x={158.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1810-tx"} x={177.0} y={33.0} fontSize={13}>{"9"}</text>
        <rect className={"ov1810-c"} x={202.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1810-tx"} x={221.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1810-c"} x={114.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1810-tx"} x={133.0} y={83.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1810-c"} x={158.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1810-tx"} x={177.0} y={83.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1810-h"} x={202.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1810-tx"} x={221.0} y={83.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1810-tr"} x={111.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1810-cap"><b>Goal:</b> {"Cheapest path when costs are learned by stepping."}</p>
      <p className="ov1810-cap"><b>Step:</b> {"Step onto cells and record their costs."}</p>
    </div>
  )
}
