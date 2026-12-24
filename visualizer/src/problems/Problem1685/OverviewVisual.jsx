const css = `
.ov1685-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1685-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1685-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1685-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1685-d { opacity: .35; }
.ov1685-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1685-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1685-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1685-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1685-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1685-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1685-root * { animation: none !important; } }
@keyframes ov1685-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1685-root" role="img" aria-label={"Sum distances from each value to every other value."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1685-c"} x={32.5} y={108.8} width={40.0} height={11.2} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1685-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1685-lb"} x={52.5} y={134}>{"1"}</text>
        <rect className={"ov1685-h"} x={117.5} y={86.2} width={40.0} height={33.8} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1685-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1685-lb"} x={137.5} y={134}>{"3"}</text>
        <rect className={"ov1685-c"} x={202.5} y={75.0} width={40.0} height={45.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1685-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1685-lb"} x={222.5} y={134}>{"4"}</text>
        <rect className={"ov1685-c"} x={287.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1685-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1685-lb"} x={307.5} y={134}>{"8"}</text>
      </svg>
      <p className="ov1685-cap"><b>Goal:</b> {"Sum distances from each value to every other value."}</p>
      <p className="ov1685-cap"><b>Step:</b> {"Prefix sums split the left and right sides."}</p>
    </div>
  )
}
