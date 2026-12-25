export default function OverviewVisual() {
  const digits = [["3", "2^3 = 8"]];
  return (
    <div className="ov372" role="img" aria-label="Process the exponent digits from the right; a power of a to the 10^i is kept modulo 1337, and each digit contributes its power">
      <style>{`
.ov372 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov372 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov372 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov372 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov372 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov372 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov372 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov372-hl 6s infinite; }
.ov372 .k0 { animation-delay: 0s; } .ov372 .k1 { animation-delay: 2s; } .ov372 .k2 { animation-delay: 4s; }
.ov372 .mv { fill: var(--primary); animation: ov372-hl 6s infinite; opacity: 0.35; }
.ov372-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov372-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov372-cap 6s infinite; }
.ov372-cap.k1 { animation-delay: 2s; } .ov372-cap.k2 { animation-delay: 4s; }
.ov372-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov372-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov372-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov372 .hl, .ov372 .mv, .ov372-cap { animation: none; }
  .ov372 .hl, .ov372 .mv { opacity: 1; }
  .ov372-caps { display: flex; flex-direction: column; }
  .ov372-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 130">
        {digits.map((d, i) => <g key={i}><rect className="bx hl k0" x="60" y="20" width="60" height="40" rx="8" /><text className="tx" x="90" y="46">{d[0]}</text><text className="dm" x="200" y="46">{d[1]}</text></g>)}
        <text className="dm" x="190" y="100">a = 2, exponent [3]: answer 8 mod 1337</text>
      </svg>
      <div className="ov372-caps">
        <span className="ov372-cap">Exponent digit 3 is the only digit: raise a to 3 for that place</span>
        <span className="ov372-cap k1">Keep the running power reduced modulo 1337 at each place value</span>
        <span className="ov372-cap k2">Result: 2^3 = 8</span>
      </div>
      <div className="ov372-goal">Goal: a^b mod 1337 where b is a very large number written as digits</div>
    </div>
  );
}
