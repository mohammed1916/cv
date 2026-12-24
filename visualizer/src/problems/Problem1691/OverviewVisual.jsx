const css = `
.ov1691-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1691-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1691-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1691-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1691-d { opacity: .35; }
.ov1691-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1691-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1691-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1691-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1691-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1691-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1691-root * { animation: none !important; } }
@keyframes ov1691-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1691-root" role="img" aria-label={"Stack cuboids for the greatest total height."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1691-c"} x={32.5} y={75.0} width={40.0} height={45.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1691-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1691-lb"} x={52.5} y={134}>{"3"}</text>
        <rect className={"ov1691-c"} x={117.5} y={45.0} width={40.0} height={75.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1691-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1691-lb"} x={137.5} y={134}>{"5"}</text>
        <rect className={"ov1691-h"} x={202.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1691-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1691-lb"} x={222.5} y={134}>{"6"}</text>
        <rect className={"ov1691-c"} x={287.5} y={60.0} width={40.0} height={60.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1691-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1691-lb"} x={307.5} y={134}>{"4"}</text>
      </svg>
      <p className="ov1691-cap"><b>Goal:</b> {"Stack cuboids for the greatest total height."}</p>
      <p className="ov1691-cap"><b>Step:</b> {"Rotate each box, keep only boxes that fit under the one below."}</p>
    </div>
  )
}
