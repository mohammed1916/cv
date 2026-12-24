const css = `
.ov1744-root { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--text); }
.ov1744-root svg { width: 100%; max-width: 400px; height: auto; overflow: visible; }
.ov1744-c { fill: var(--surface2); stroke: var(--border); stroke-width: 1.2; }
.ov1744-h { fill: var(--primary); fill-opacity: .25; stroke: var(--primary); stroke-width: 1.6; }
.ov1744-d { opacity: .35; }
.ov1744-lb { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1744-lbl { fill: var(--text-dim); font: 600 12px system-ui, sans-serif; text-anchor: end; dominant-baseline: middle; }
.ov1744-tx { fill: var(--text); font: 600 13px system-ui, sans-serif; text-anchor: middle; dominant-baseline: middle; }
.ov1744-ln { stroke: var(--border); stroke-width: 1.5; }
.ov1744-cap { margin: 0; font-size: .9rem; color: var(--text-dim); text-align: center; }
.ov1744-cap b { color: var(--text); }
@media (prefers-reduced-motion: reduce) { .ov1744-root * { animation: none !important; } }
@keyframes ov1744-grow { 0%, 100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
`

export default function OverviewVisual() {
  return (
    <div className="ov1744-root" role="img" aria-label={"Can a favourite candy be eaten on a chosen day?"}>
      <style>{css}</style>
      <svg viewBox="0 0 360 150" aria-hidden="true">
        <rect className={"ov1744-c"} x={32.5} y={68.6} width={40.0} height={51.4} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1744-grow 2.6s ease-in-out 0.00s infinite" }} />
        <text className={"ov1744-lb"} x={52.5} y={134}>{"4"}</text>
        <rect className={"ov1744-c"} x={117.5} y={94.3} width={40.0} height={25.7} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1744-grow 2.6s ease-in-out 0.15s infinite" }} />
        <text className={"ov1744-lb"} x={137.5} y={134}>{"2"}</text>
        <rect className={"ov1744-h"} x={202.5} y={30.0} width={40.0} height={90.0} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1744-grow 2.6s ease-in-out 0.30s infinite" }} />
        <text className={"ov1744-lb"} x={222.5} y={134}>{"7"}</text>
        <rect className={"ov1744-c"} x={287.5} y={81.4} width={40.0} height={38.6} rx={4} style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animation: "ov1744-grow 2.6s ease-in-out 0.45s infinite" }} />
        <text className={"ov1744-lb"} x={307.5} y={134}>{"3"}</text>
      </svg>
      <p className="ov1744-cap"><b>Goal:</b> {"Can a favourite candy be eaten on a chosen day?"}</p>
      <p className="ov1744-cap"><b>Step:</b> {"Compare the day window with running candy totals."}</p>
    </div>
  )
}
