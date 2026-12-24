const css = `
.ov1760-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1760-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1760-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1760-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1760-d { opacity: .35; }
.ov1760-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1760-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1760-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1760-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1760-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1760-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1760-root * { animation: none !important; } }
@keyframes ov1760-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1760-root" role="img" aria-label={"Minimise the largest bag after limited splits."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1760-h"} x={46.7} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1760-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1760-lb"} x={66.7} y={134}>{"9"}</text>
        <rect className={"ov1760-c"} x={160.0} y={70.0} width={40.0} height={50.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1760-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1760-lb"} x={180.0} y={134}>{"5"}</text>
        <rect className={"ov1760-c"} x={273.3} y={80.0} width={40.0} height={40.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1760-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1760-lb"} x={293.3} y={134}>{"4"}</text>
      </svg>
      <p className="ov1760-cap"><b>Goal:</b> {"Minimise the largest bag after limited splits."}</p>
      <p className="ov1760-cap"><b>Step:</b> {"Binary search on the largest bag size."}</p>
    </div>
  )
}
