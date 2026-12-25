export default function OverviewVisual() {
  const outs = [["ab", "k a b"], ["a1", "a + 1"], ["1b", "1 + b"], ["2", "2 letters"]];
  return (
    <div className="ov320" role="img" aria-label="At each letter choose to keep it or replace it by a count; each complete choice is one abbreviation of the word">
      <style>{`
.ov320 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov320 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov320 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov320 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov320 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov320 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov320 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov320-hl 6s infinite; }
.ov320 .k0 { animation-delay: 0s; } .ov320 .k1 { animation-delay: 2s; } .ov320 .k2 { animation-delay: 4s; }
.ov320 .mv { fill: var(--primary); animation: ov320-hl 6s infinite; opacity: 0.35; }
.ov320-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov320-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov320-cap 6s infinite; }
.ov320-cap.k1 { animation-delay: 2s; } .ov320-cap.k2 { animation-delay: 4s; }
.ov320-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov320-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov320-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov320 .hl, .ov320 .mv, .ov320-cap { animation: none; }
  .ov320 .hl, .ov320 .mv { opacity: 1; }
  .ov320-caps { display: flex; flex-direction: column; }
  .ov320-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 170">
        {outs.map((o, i) => <g key={i}><rect className={"bx hl k" + Math.min(2, i)} x={20 + i * 88} y="40" width="76" height="34" rx="6" /><text className="tx" x={58 + i * 88} y="63">{o[0]}</text><text className="dm" x={58 + i * 88} y="92">{o[1]}</text></g>)}
        <text className="dm" x="190" y="126">each letter is kept or folded into a running count</text>
      </svg>
      <div className="ov320-caps">
        <span className="ov320-cap">Keep both letters: ab</span>
        <span className="ov320-cap k1">Replace the second letter by its count: a1</span>
        <span className="ov320-cap k2">Replace the first, keep the second, or replace both: 1b and 2 are the other choices</span>
      </div>
      <div className="ov320-goal">Goal: all abbreviations of a word, found by branching keep versus count</div>
    </div>
  );
}
