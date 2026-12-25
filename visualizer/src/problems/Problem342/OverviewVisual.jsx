export default function OverviewVisual() {
  const bits = [0, 0, 0, 1, 0];
  return (
    <div className="ov342" role="img" aria-label="A power of four has one set bit, and that bit sits at an even position; a mask 0x55555555 checks the position">
      <style>{`
.ov342 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov342 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov342 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov342 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov342 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov342 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov342 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov342-hl 6s infinite; }
.ov342 .k0 { animation-delay: 0s; } .ov342 .k1 { animation-delay: 2s; } .ov342 .k2 { animation-delay: 4s; }
.ov342 .mv { fill: var(--primary); animation: ov342-hl 6s infinite; opacity: 0.35; }
.ov342-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov342-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov342-cap 6s infinite; }
.ov342-cap.k1 { animation-delay: 2s; } .ov342-cap.k2 { animation-delay: 4s; }
.ov342-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov342-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov342-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov342 .hl, .ov342 .mv, .ov342-cap { animation: none; }
  .ov342 .hl, .ov342 .mv { opacity: 1; }
  .ov342-caps { display: flex; flex-direction: column; }
  .ov342-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {bits.map((b, i) => <g key={i}><rect className={"bx" + (b ? " hl k2" : "")} x={20 + i * 60} y="20" width="50" height="40" rx="6" /><text className="tx" x={45 + i * 60} y="45">{b}</text><text className="dm" x={45 + i * 60} y="76">{"bit " + i}</text></g>)}
        <text className="dm" x="190" y="112">16 = 10000: one set bit at position 4 (even)</text>
        <text className="dm" x="190" y="130">mask 0x55555555 keeps even positions, 16 AND mask ≠ 0</text>
      </svg>
      <div className="ov342-caps">
        <span className="ov342-cap">16 has exactly one set bit, which is a power of two</span>
        <span className="ov342-cap k1">That bit is at position 4: an even position, so it is a power of four</span>
        <span className="ov342-cap k2">16 AND mask keeps the bit, so the check passes: return true</span>
      </div>
      <div className="ov342-goal">Goal: power of four in O(1) bit operations</div>
    </div>
  );
}
