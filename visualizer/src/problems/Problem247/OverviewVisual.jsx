export default function OverviewVisual() {
  const pairs = [["1", "1"], ["6", "9"], ["8", "8"], ["9", "6"]];
  const outs = ["11", "69", "88", "96"];
  return (
    <div className="ov247" role="img" aria-label="Build strobogrammatic strings from the outside in: each layer adds a mirrored pair, and the outer layer may not start with 0">
      <style>{`
.ov247 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov247 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov247 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov247 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov247 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov247 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov247 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov247-hl 6s infinite; }
.ov247 .k0 { animation-delay: 0s; } .ov247 .k1 { animation-delay: 2s; } .ov247 .k2 { animation-delay: 4s; }
.ov247 .mv { fill: var(--primary); animation: ov247-hl 6s infinite; opacity: 0.35; }
.ov247-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov247-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov247-cap 6s infinite; }
.ov247-cap.k1 { animation-delay: 2s; } .ov247-cap.k2 { animation-delay: 4s; }
.ov247-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov247-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov247-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov247 .hl, .ov247 .mv, .ov247-cap { animation: none; }
  .ov247 .hl, .ov247 .mv { opacity: 1; }
  .ov247-caps { display: flex; flex-direction: column; }
  .ov247-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {pairs.map((p, i) => <g key={i}><rect className="bx" x={20 + i * 88} y="10" width="76" height="36" rx="6" /><text className="tx" x={58 + i * 88} y="34">{p[0] + " " + p[1]}</text></g>)}
        <rect className="hl k0" x="10" y="4" width="360" height="50" rx="10" />
        <text className="dm" x="190" y="78">n = 2: the outer pair is the whole number</text>
        {outs.map((o, i) => <g key={"o" + i}><rect className="hl k2" x={24 + i * 88} y="100" width="72" height="34" rx="8" /><text className="tx" x={60 + i * 88} y="122">{o}</text></g>)}
        <text className="dm" x="190" y="152">0 is not allowed on the outside, so 00 is dropped</text>
      </svg>
      <div className="ov247-caps">
        <span className="ov247-cap">Pairs that mirror each other: 11, 69, 88, 96 (0 0 is not allowed here)</span>
        <span className="ov247-cap k1">Each pair is one layer; a single 0 pairing is skipped at the outside</span>
        <span className="ov247-cap k2">The four results are the answer list: 11, 69, 88, 96</span>
      </div>
      <div className="ov247-goal">Goal: list all strobogrammatic numbers with n digits</div>
    </div>
  );
}
