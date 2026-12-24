const css = `
.ov1861-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1861-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1861-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1861-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1861-d { opacity: .35; }
.ov1861-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1861-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1861-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1861-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1861-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1861-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1861-root * { animation: none !important; } }
@keyframes ov1861-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(0.0px, 50.0px); } 66.7% { transform: translate(0.0px, 100.0px); } 100% { transform: translate(0px, 0px); } }
.ov1861-tr0 { animation: ov1861-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1861-root" role="img" aria-label={"Rotate the box; stones fall against obstacles."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 174" aria-hidden="true">
        <rect className={"ov1861-c"} x={114.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={133.0} y={33.0} fontSize={13}>{"#"}</text>
        <rect className={"ov1861-c"} x={158.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={177.0} y={33.0} fontSize={13}>{"."}</text>
        <rect className={"ov1861-h"} x={202.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={221.0} y={33.0} fontSize={13}>{"O"}</text>
        <rect className={"ov1861-c"} x={114.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={133.0} y={83.0} fontSize={13}>{"."}</text>
        <rect className={"ov1861-c"} x={158.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={177.0} y={83.0} fontSize={13}>{"O"}</text>
        <rect className={"ov1861-c"} x={202.0} y={64.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={221.0} y={83.0} fontSize={13}>{"#"}</text>
        <rect className={"ov1861-c"} x={114.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={133.0} y={133.0} fontSize={13}>{"."}</text>
        <rect className={"ov1861-c"} x={158.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={177.0} y={133.0} fontSize={13}>{"."}</text>
        <rect className={"ov1861-c"} x={202.0} y={114.0} width={38} height={38} rx={6} />
        <text className={"ov1861-tx"} x={221.0} y={133.0} fontSize={13}>{"."}</text>
        <rect className={"ov1861-tr"} x={199.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1861-cap"><b>Goal:</b> {"Rotate the box; stones fall against obstacles."}</p>
      <p className="ov1861-cap"><b>Step:</b> {"Rotate, then let each stone drop to the next block."}</p>
    </div>
  )
}
