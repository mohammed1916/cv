const css = `
.ov1698-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1698-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1698-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1698-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1698-d { opacity: .35; }
.ov1698-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1698-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1698-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1698-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1698-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1698-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1698-root * { animation: none !important; } }
@keyframes ov1698-tr0 { 0.0% { transform: translate(0.0px, 0.0px); } 25.0% { transform: translate(44.0px, 0.0px); } 50.0% { transform: translate(88.0px, 0.0px); } 75.0% { transform: translate(132.0px, 0.0px); } 100% { transform: translate(0px, 0px); } }
.ov1698-tr0 { animation: ov1698-tr0 6.2s linear infinite; }
`

export default function OverviewVisual() {
  return (
    <div className="ov1698-root" role="img" aria-label={"Count the distinct substrings of a string."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 74" aria-hidden="true">
        <text className={"ov1698-lbl"} x={113.0} y={33.0}>{"text"}</text>
        <rect className={"ov1698-h"} x={121.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1698-tx"} x={140.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1698-h"} x={165.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1698-tx"} x={184.0} y={33.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1698-c"} x={209.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1698-tx"} x={228.0} y={33.0} fontSize={13}>{"a"}</text>
        <rect className={"ov1698-c"} x={253.0} y={14.0} width={38} height={38} rx={6} />
        <text className={"ov1698-tx"} x={272.0} y={33.0} fontSize={13}>{"b"}</text>
        <rect className={"ov1698-tr"} x={118.0} y={11.0} width={44} height={44} rx={8} />
      </svg>
      <p className="ov1698-cap"><b>Goal:</b> {"Count the distinct substrings of a string."}</p>
      <p className="ov1698-cap"><b>Step:</b> {"From each start, record each new substring once."}</p>
    </div>
  )
}
