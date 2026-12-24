const css = `
.ov1860-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1860-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1860-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1860-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1860-d { opacity: .35; }
.ov1860-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1860-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1860-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1860-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1860-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1860-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1860-root * { animation: none !important; } }
@keyframes ov1860-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1860-root" role="img" aria-label={"Simulate memory requests until one bank cannot serve."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1860-c"} x={32.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1860-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1860-lb"} x={52.5} y={134}>{"8"}</text>
        <rect className={"ov1860-c"} x={117.5} y={52.5} width={40.0} height={67.5} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1860-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1860-lb"} x={137.5} y={134}>{"6"}</text>
        <rect className={"ov1860-c"} x={202.5} y={75.0} width={40.0} height={45.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1860-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1860-lb"} x={222.5} y={134}>{"4"}</text>
        <rect className={"ov1860-c"} x={287.5} y={97.5} width={40.0} height={22.5} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1860-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1860-lb"} x={307.5} y={134}>{"2"}</text>
      </svg>
      <p className="ov1860-cap"><b>Goal:</b> {"Simulate memory requests until one bank cannot serve."}</p>
      <p className="ov1860-cap"><b>Step:</b> {"Give each request to the larger bank."}</p>
    </div>
  )
}
