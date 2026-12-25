export default function OverviewVisual() {
  const nibbles = ["f", "f", "f", "f", "f", "f", "f", "f"];
  return (
    <div className="ov405" role="img" aria-label="Map a negative number to its 32-bit form, then take the lowest four bits as one hex digit, shifting them away each step">
      <style>{`
.ov405 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov405 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov405 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov405 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov405 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov405 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov405 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov405-hl 6s infinite; }
.ov405 .k0 { animation-delay: 0s; } .ov405 .k1 { animation-delay: 2s; } .ov405 .k2 { animation-delay: 4s; }
.ov405 .mv { fill: var(--primary); animation: ov405-hl 6s infinite; opacity: 0.35; }
.ov405-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov405-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov405-cap 6s infinite; }
.ov405-cap.k1 { animation-delay: 2s; } .ov405-cap.k2 { animation-delay: 4s; }
.ov405-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov405-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov405-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov405 .hl, .ov405 .mv, .ov405-cap { animation: none; }
  .ov405 .hl, .ov405 .mv { opacity: 1; }
  .ov405-caps { display: flex; flex-direction: column; }
  .ov405-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {nibbles.map((h, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, Math.floor(i / 3))} x={8 + i * 44} y="20" width="38" height="36" rx="6" /><text className="tx" x={27 + i * 44} y="44">{h}</text></g>)}
        <text className="dm" x="190" y="92">-1 as 32 bits is all ones: eight hex digits f</text>
      </svg>
      <div className="ov405-caps">
        <span className="ov405-cap">Negative -1 is stored as 0xFFFFFFFF in 32 bits</span>
        <span className="ov405-cap k1">Take the lowest four bits (1111 = f) and shift right four times</span>
        <span className="ov405-cap k2">Eight hex digits, all f: the answer is ffffffff</span>
      </div>
      <div className="ov405-goal">Goal: hex string for an integer, including negatives in two's complement</div>
    </div>
  );
}
