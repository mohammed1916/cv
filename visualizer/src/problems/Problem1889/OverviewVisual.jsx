const css = `
.ov1889-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1889-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1889-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1889-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1889-d { opacity: .35; }
.ov1889-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1889-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1889-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1889-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1889-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1889-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1889-root * { animation: none !important; } }
@keyframes ov1889-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1889-root" role="img" aria-label={"Smallest total space wasted by boxes."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1889-c"} x={32.5} y={94.3} width={40.0} height={25.7} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1889-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1889-lb"} x={52.5} y={134}>{"2"}</text>
        <rect className={"ov1889-c"} x={117.5} y={81.4} width={40.0} height={38.6} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1889-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1889-lb"} x={137.5} y={134}>{"3"}</text>
        <rect className={"ov1889-h"} x={202.5} y={55.7} width={40.0} height={64.3} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1889-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1889-lb"} x={222.5} y={134}>{"5"}</text>
        <rect className={"ov1889-c"} x={287.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1889-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1889-lb"} x={307.5} y={134}>{"7"}</text>
      </svg>
      <p className="ov1889-cap"><b>Goal:</b> {"Smallest total space wasted by boxes."}</p>
      <p className="ov1889-cap"><b>Step:</b> {"Sort packages; give each the smallest box that fits."}</p>
    </div>
  )
}
