export default function OverviewVisual() {
  const n = [1, 0, 0, 0];
  const m = [0, 1, 1, 1];
  return (
    <div className="ov231" role="img" aria-label="A power of two has one set bit; subtracting one flips it and every bit below it, so n AND (n - 1) is zero">
      <style>{`
.ov231 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov231 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov231 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov231 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov231 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov231 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov231 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov231-hl 6s infinite; }
.ov231 .k0 { animation-delay: 0s; } .ov231 .k1 { animation-delay: 2s; } .ov231 .k2 { animation-delay: 4s; }
.ov231 .mv { fill: var(--primary); animation: ov231-hl 6s infinite; opacity: 0.35; }
.ov231-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov231-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov231-cap 6s infinite; }
.ov231-cap.k1 { animation-delay: 2s; } .ov231-cap.k2 { animation-delay: 4s; }
.ov231-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov231-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov231-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov231 .hl, .ov231 .mv, .ov231-cap { animation: none; }
  .ov231 .hl, .ov231 .mv { opacity: 1; }
  .ov231-caps { display: flex; flex-direction: column; }
  .ov231-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 160">
        {n.map((b, i) => <g key={"n" + i}><rect className="bx" x={60 + i * 46} y="8" width="38" height="32" rx="6" /><text className="tx" x={79 + i * 46} y="30">{b}</text></g>)}
        {m.map((b, i) => <g key={"m" + i}><rect className="bx" x={60 + i * 46} y="58" width="38" height="32" rx="6" /><text className="tx" x={79 + i * 46} y="80">{b}</text></g>)}
        <rect className="hl k0" x="54" y="2" width="170" height="44" rx="8" />
        <rect className="hl k1" x="54" y="52" width="170" height="44" rx="8" />
        {[0, 1, 2, 3].map(i => <rect key={i} className="hl k2" x={60 + i * 46} y="104" width="38" height="32" rx="6" />)}
        <text className="dm" x="60" y="122">AND:  0 0 0 0</text>
        <text className="dm" x="190" y="152">n = 8 (1000), n - 1 = 7 (0111)</text>
      </svg>
      <div className="ov231-caps">
        <span className="ov231-cap">n = 8 has a single 1 bit</span>
        <span className="ov231-cap k1">n - 1 = 7 flips that bit and sets all the bits below it</span>
        <span className="ov231-cap k2">AND is 0 for a power of two, so the answer is true</span>
      </div>
      <div className="ov231-goal">Goal: decide power-of-two with one bit operation</div>
    </div>
  );
}
