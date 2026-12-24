const css = `
.ov1753-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1753-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1753-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1753-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1753-d { opacity: .35; }
.ov1753-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1753-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1753-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1753-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1753-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1753-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1753-root * { animation: none !important; } }
@keyframes ov1753-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1753-root" role="img" aria-label={"Most moves removing one stone from two piles each turn."}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1753-c"} x={46.7} y={90.0} width={40.0} height={30.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1753-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1753-lb"} x={66.7} y={134}>{"2"}</text>
        <rect className={"ov1753-h"} x={160.0} y={60.0} width={40.0} height={60.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1753-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1753-lb"} x={180.0} y={134}>{"4"}</text>
        <rect className={"ov1753-h"} x={273.3} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1753-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1753-lb"} x={293.3} y={134}>{"6"}</text>
      </svg>
      <p className="ov1753-cap"><b>Goal:</b> {"Most moves removing one stone from two piles each turn."}</p>
      <p className="ov1753-cap"><b>Step:</b> {"Always take from the two largest piles."}</p>
    </div>
  )
}
