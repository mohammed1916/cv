const css = `
.ov1881-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1881-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1881-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1881-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1881-d { opacity: .35; }
.ov1881-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1881-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1881-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1881-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1881-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1881-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1881-root * { animation: none !important; } }
@keyframes ov1881-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 33.3% { transform: translate(44.0px, 0.0px); } 66.7% { transform: translate(88.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1881-tr0 { animation: ov1881-tr0 4.8s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1881-root" role="img" aria-label={"Insert digit x for the largest signed value."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1881-lbl"} x={135.0} y={33.0}>{"digits"}</text>
        <rect className={"ov1881-c"} x={143.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1881-tx"} x={162.0} y={33.0} fontSize={13}>{"9"}</text>
        <rect className={"ov1881-h"} x={187.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1881-tx"} x={206.0} y={33.0} fontSize={13}>{"5"}</text>
        <rect className={"ov1881-c"} x={231.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1881-tx"} x={250.0} y={33.0} fontSize={13}>{"3"}</text>
        <rect className={"ov1881-tr"} x={140.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1881-cap"><b>Goal:</b> {"Insert digit x for the largest signed value."}</p>
      <p className="ov1881-cap"><b>Step:</b> {"Place it before the first digit it beats."}</p>
    </div>
  )
}
