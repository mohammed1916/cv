const css = `
.ov1793-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1793-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1793-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1793-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1793-d { opacity: .35; }
.ov1793-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1793-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1793-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1793-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1793-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1793-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1793-root * { animation: none !important; } }
@keyframes ov1793-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1793-root" role="img" aria-label={"Best minimum times width over subarrays containing k."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1793-c"} x={24.0} y={105.0} width={40.0} height={15.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1793-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1793-lb"} x={44.0} y={134}>{"1"}</text>
        <rect className={"ov1793-c"} x={92.0} y={60.0} width={40.0} height={60.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1793-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1793-lb"} x={112.0} y={134}>{"4"}</text>
        <rect className={"ov1793-h"} x={160.0} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1793-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1793-lb"} x={180.0} y={134}>{"6"}</text>
        <rect className={"ov1793-c"} x={228.0} y={45.0} width={40.0} height={75.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1793-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1793-lb"} x={248.0} y={134}>{"5"}</text>
        <rect className={"ov1793-c"} x={296.0} y={90.0} width={40.0} height={30.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1793-grow 2.6s ease-in-out 0.60s infinite" }} />
        <text className={"ov1793-lb"} x={316.0} y={134}>{"2"}</text>
      </svg>
      <p className="ov1793-cap"><b>Goal:</b> {"Best minimum times width over subarrays containing k."}</p>
      <p className="ov1793-cap"><b>Step:</b> {"Expand outward from index k."}</p>
    </div>
  )
}
