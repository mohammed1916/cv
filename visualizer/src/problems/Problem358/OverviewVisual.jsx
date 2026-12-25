export default function OverviewVisual() {
  const out = ["a", "b", "c", "a", "b", "c"];
  return (
    <div className="ov358" role="img" aria-label="Place the most frequent letter that is out of cooldown; a placed letter cannot appear again until k positions later">
      <style>{`
.ov358 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov358 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov358 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov358 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov358 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov358 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov358 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov358-hl 6s infinite; }
.ov358 .k0 { animation-delay: 0s; } .ov358 .k1 { animation-delay: 2s; } .ov358 .k2 { animation-delay: 4s; }
.ov358 .mv { fill: var(--primary); animation: ov358-hl 6s infinite; opacity: 0.35; }
.ov358-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov358-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov358-cap 6s infinite; }
.ov358-cap.k1 { animation-delay: 2s; } .ov358-cap.k2 { animation-delay: 4s; }
.ov358-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov358-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov358-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov358 .hl, .ov358 .mv, .ov358-cap { animation: none; }
  .ov358 .hl, .ov358 .mv { opacity: 1; }
  .ov358-caps { display: flex; flex-direction: column; }
  .ov358-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {out.map((c, i) => <g key={i}><rect className={"bx hl k" + (i < 2 ? 0 : i < 4 ? 1 : 2)} x={10 + i * 60} y="20" width="48" height="36" rx="6" /><text className="tx" x={34 + i * 60} y="44">{c}</text><text className="dm" x={34 + i * 60} y="72">{i}</text></g>)}
        <text className="dm" x="190" y="108">k = 3: each letter repeats at least 3 positions later</text>
      </svg>
      <div className="ov358-caps">
        <span className="ov358-cap">Place a at position 0, then b and c: all three are now cooling down</span>
        <span className="ov358-cap k1">Next a is allowed at position 3, and b at 4, c at 5</span>
        <span className="ov358-cap k2">Result abcabc: every repeat is exactly k = 3 apart</span>
      </div>
      <div className="ov358-goal">Goal: rearranged string where equal letters are at least k apart, or empty if impossible</div>
    </div>
  );
}
