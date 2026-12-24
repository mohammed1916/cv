const css = `
.ov1752-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1752-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1752-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1752-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1752-d { opacity: .35; }
.ov1752-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1752-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1752-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1752-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1752-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1752-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1752-root * { animation: none !important; } }
@keyframes ov1752-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1752-root" role="img" aria-label={"Is the array a rotation of a sorted array?"}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1752-c"} x={24.0} y={66.0} width={40.0} height={54.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1752-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1752-lb"} x={44.0} y={134}>{"3"}</text>
        <rect className={"ov1752-c"} x={92.0} y={48.0} width={40.0} height={72.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1752-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1752-lb"} x={112.0} y={134}>{"4"}</text>
        <rect className={"ov1752-h"} x={160.0} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1752-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1752-lb"} x={180.0} y={134}>{"5"}</text>
        <rect className={"ov1752-h"} x={228.0} y={102.0} width={40.0} height={18.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1752-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1752-lb"} x={248.0} y={134}>{"1"}</text>
        <rect className={"ov1752-c"} x={296.0} y={84.0} width={40.0} height={36.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1752-grow 2.6s ease-in-out 0.60s infinite" }} />
        <text className={"ov1752-lb"} x={316.0} y={134}>{"2"}</text>
      </svg>
      <p className="ov1752-cap"><b>Goal:</b> {"Is the array a rotation of a sorted array?"}</p>
      <p className="ov1752-cap"><b>Step:</b> {"Count drops around the circle; allow at most one."}</p>
    </div>
  )
}
