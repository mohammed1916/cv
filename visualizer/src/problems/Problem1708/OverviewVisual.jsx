const css = `
.ov1708-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1708-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1708-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1708-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1708-d { opacity: .35; }
.ov1708-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1708-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1708-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1708-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1708-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1708-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1708-root * { animation: none !important; } }
@keyframes ov1708-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1708-tr0 { animation: ov1708-tr0 3.4s linear infinite; }
@keyframes ov1708-tr1 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1708-tr1 { animation: ov1708-tr1 3.4s linear infinite; }
@keyframes ov1708-tr2 { 0.0% { transform: translate(0.0px, 0.0px); } 50.0% { transform: translate(44.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1708-tr2 { animation: ov1708-tr2 3.4s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1708-root" role="img" aria-label={"Largest window of length k, compared lexicographically."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1708-lbl"} x={113.0} y={33.0}>{"nums"}</text>
        <rect className={"ov1708-c"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1708-tx"} x={140.0} y={33.0} fontSize={13}>{"1"}</text>
        <rect className={"ov1708-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1708-tx"} x={184.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1708-h"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1708-tx"} x={228.0} y={33.0} fontSize={13}>{"2"}</text>
        <rect className={"ov1708-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1708-tx"} x={272.0} y={33.0} fontSize={13}>{"4"}</text>
        <rect className={"ov1708-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
        <rect className={"ov1708-tr"} x={162.0} y={11.0} width={44} height={44} rx={8} />
        <rect className={"ov1708-tr"} x={206.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1708-cap"><b>Goal:</b> {"Largest window of length k, compared lexicographically."}</p>
      <p className="ov1708-cap"><b>Step:</b> {"Slide the window and keep the largest."}</p>
    </div>
  )
}
