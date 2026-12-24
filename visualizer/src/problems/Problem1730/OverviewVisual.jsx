const css = `
.ov1730-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1730-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1730-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1730-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1730-d { opacity: .35; }
.ov1730-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1730-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1730-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1730-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1730-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1730-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1730-root * { animation: none !important; } }
@keyframes ov1730-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 25.0% { transform: translate(0.0px, 50.0px); } 50.0% { transform: translate(44.0px, 50.0px); } 75.0% { transform: translate(88.0px, 50.0px); } 100% { transform: translate(0px, 0px); } }
.ov1730-tr0 { animation: ov1730-tr0 6.2s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1730-root" role="img" aria-label={"Fewest steps from start to any food cell."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <rect className={"ov1730-c"} x={114.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={133.0} y={33.0} fontSize={13}>{"S"}</text>
        <rect className={"ov1730-c"} x={158.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={177.0} y={33.0} fontSize={13}>{"."}</text>
        <rect className={"ov1730-c"} x={202.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={221.0} y={33.0} fontSize={13}>{"#"}</text>
        <rect className={"ov1730-c"} x={114.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={133.0} y={83.0} fontSize={13}>{"."}</text>
        <rect className={"ov1730-c"} x={158.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={177.0} y={83.0} fontSize={13}>{"."}</text>
        <rect className={"ov1730-h"} x={202.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={221.0} y={83.0} fontSize={13}>{"F"}</text>
        <rect className={"ov1730-c"} x={114.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={133.0} y={133.0} fontSize={13}>{"#"}</text>
        <rect className={"ov1730-c"} x={158.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={177.0} y={133.0} fontSize={13}>{"."}</text>
        <rect className={"ov1730-c"} x={202.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1730-tx"} x={221.0} y={133.0} fontSize={13}>{"."}</text>
        <rect className={"ov1730-tr"} x={111.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1730-cap"><b>Goal:</b> {"Fewest steps from start to any food cell."}</p>
      <p className="ov1730-cap"><b>Step:</b> {"Expand outward level by level until food."}</p>
    </div>
  )
}
