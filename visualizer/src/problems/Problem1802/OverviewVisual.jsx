const css = `
.ov1802-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1802-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1802-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1802-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1802-d { opacity: .35; }
.ov1802-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1802-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1802-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1802-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1802-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1802-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1802-root * { animation: none !important; } }
@keyframes ov1802-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1802-root" role="img" aria-label={"Largest value at one index under sum and step limits."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1802-c"} x={14.3} y={97.5} width={40.0} height={22.5} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1802-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1802-lb"} x={34.3} y={134}>{"1"}</text>
        <rect className={"ov1802-c"} x={62.9} y={75.0} width={40.0} height={45.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1802-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1802-lb"} x={82.9} y={134}>{"2"}</text>
        <rect className={"ov1802-c"} x={111.4} y={52.5} width={40.0} height={67.5} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1802-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1802-lb"} x={131.4} y={134}>{"3"}</text>
        <rect className={"ov1802-h"} x={160.0} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1802-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1802-lb"} x={180.0} y={134}>{"4"}</text>
        <rect className={"ov1802-c"} x={208.6} y={52.5} width={40.0} height={67.5} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1802-grow 2.6s ease-in-out 0.60s infinite" }} />
        <text className={"ov1802-lb"} x={228.6} y={134}>{"3"}</text>
        <rect className={"ov1802-c"} x={257.1} y={75.0} width={40.0} height={45.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1802-grow 2.6s ease-in-out 0.75s infinite" }} />
        <text className={"ov1802-lb"} x={277.1} y={134}>{"2"}</text>
        <rect className={"ov1802-c"} x={305.7} y={97.5} width={40.0} height={22.5} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1802-grow 2.6s ease-in-out 0.90s infinite" }} />
        <text className={"ov1802-lb"} x={325.7} y={134}>{"1"}</text>
      </svg>
      <p className="ov1802-cap"><b>Goal:</b> {"Largest value at one index under sum and step limits."}</p>
      <p className="ov1802-cap"><b>Step:</b> {"Build slopes down both sides from the peak."}</p>
    </div>
  )
}
