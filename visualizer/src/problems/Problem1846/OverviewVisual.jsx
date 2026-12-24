const css = `
.ov1846-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1846-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1846-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1846-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1846-d { opacity: .35; }
.ov1846-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1846-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1846-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1846-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1846-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1846-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1846-root * { animation: none !important; } }
@keyframes ov1846-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1846-root" role="img" aria-label={"Largest final value after decreases and rearrangement."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1846-c"} x={32.5} y={102.0} width={40.0} height={18.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1846-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1846-lb"} x={52.5} y={134}>{"1"}</text>
        <rect className={"ov1846-c"} x={117.5} y={84.0} width={40.0} height={36.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1846-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1846-lb"} x={137.5} y={134}>{"2"}</text>
        <rect className={"ov1846-c"} x={202.5} y={84.0} width={40.0} height={36.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1846-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1846-lb"} x={222.5} y={134}>{"2"}</text>
        <rect className={"ov1846-h"} x={287.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1846-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1846-lb"} x={307.5} y={134}>{"5"}</text>
      </svg>
      <p className="ov1846-cap"><b>Goal:</b> {"Largest final value after decreases and rearrangement."}</p>
      <p className="ov1846-cap"><b>Step:</b> {"Sort, set first to one, then cap each step by one."}</p>
    </div>
  )
}
