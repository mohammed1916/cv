const css = `
.ov1671-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1671-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1671-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1671-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1671-d { opacity: .35; }
.ov1671-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1671-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1671-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1671-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1671-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1671-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1671-root * { animation: none !important; } }
@keyframes ov1671-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1671-root" role="img" aria-label={"Remove the fewest so the rest is a mountain."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1671-c"} x={14.3} y={94.3} width={40.0} height={25.7} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1671-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1671-lb"} x={34.3} y={134}>{"2"}</text>
        <rect className={"ov1671-c"} x={62.9} y={55.7} width={40.0} height={64.3} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1671-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1671-lb"} x={82.9} y={134}>{"5"}</text>
        <rect className={"ov1671-h"} x={111.4} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1671-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1671-lb"} x={131.4} y={134}>{"7"}</text>
        <rect className={"ov1671-c"} x={160.0} y={68.6} width={40.0} height={51.4} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1671-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1671-lb"} x={180.0} y={134}>{"4"}</text>
        <rect className={"ov1671-c"} x={208.6} y={81.4} width={40.0} height={38.6} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1671-grow 2.6s ease-in-out 0.60s infinite" }} />
        <text className={"ov1671-lb"} x={228.6} y={134}>{"3"}</text>
        <rect className={"ov1671-c"} x={257.1} y={42.9} width={40.0} height={77.1} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1671-grow 2.6s ease-in-out 0.75s infinite" }} />
        <text className={"ov1671-lb"} x={277.1} y={134}>{"6"}</text>
        <rect className={"ov1671-c"} x={305.7} y={107.1} width={40.0} height={12.9} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1671-grow 2.6s ease-in-out 0.90s infinite" }} />
        <text className={"ov1671-lb"} x={325.7} y={134}>{"1"}</text>
      </svg>
      <p className="ov1671-cap"><b>Goal:</b> {"Remove the fewest so the rest is a mountain."}</p>
      <p className="ov1671-cap"><b>Step:</b> {"Each peak: longest rise into it plus longest fall out."}</p>
    </div>
  )
}
