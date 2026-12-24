const css = `
.ov1884-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1884-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1884-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1884-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1884-d { opacity: .35; }
.ov1884-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1884-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1884-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1884-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1884-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1884-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1884-root * { animation: none !important; } }
@keyframes ov1884-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1884-root" role="img" aria-label={"Fewest drops with two eggs to find the floor."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1884-c"} x={24.0} y={102.0} width={40.0} height={18.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1884-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1884-lb"} x={44.0} y={134}>{"1"}</text>
        <rect className={"ov1884-c"} x={92.0} y={84.0} width={40.0} height={36.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1884-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1884-lb"} x={112.0} y={134}>{"2"}</text>
        <rect className={"ov1884-h"} x={160.0} y={66.0} width={40.0} height={54.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1884-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1884-lb"} x={180.0} y={134}>{"3"}</text>
        <rect className={"ov1884-c"} x={228.0} y={48.0} width={40.0} height={72.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1884-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1884-lb"} x={248.0} y={134}>{"4"}</text>
        <rect className={"ov1884-c"} x={296.0} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1884-grow 2.6s ease-in-out 0.60s infinite" }} />
        <text className={"ov1884-lb"} x={316.0} y={134}>{"5"}</text>
      </svg>
      <p className="ov1884-cap"><b>Goal:</b> {"Fewest drops with two eggs to find the floor."}</p>
      <p className="ov1884-cap"><b>Step:</b> {"Each drop lowers the next step by one."}</p>
    </div>
  )
}
