export default function OverviewVisual() {
  const word = ["i", "n", "t", "e", "r", "n", "a", "t", "i", "o", "n"];
  return (
    <div className="ov408" role="img" aria-label="Walk the word and the abbreviation together: a digit run skips that many letters, and a letter must match the word letter at the pointer">
      <style>{`
.ov408 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov408 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov408 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov408 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov408 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov408 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov408 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov408-hl 6s infinite; }
.ov408 .k0 { animation-delay: 0s; } .ov408 .k1 { animation-delay: 2s; } .ov408 .k2 { animation-delay: 4s; }
.ov408 .mv { fill: var(--primary); animation: ov408-hl 6s infinite; opacity: 0.35; }
.ov408-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov408-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov408-cap 6s infinite; }
.ov408-cap.k1 { animation-delay: 2s; } .ov408-cap.k2 { animation-delay: 4s; }
.ov408-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov408-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov408-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov408 .hl, .ov408 .mv, .ov408-cap { animation: none; }
  .ov408 .hl, .ov408 .mv { opacity: 1; }
  .ov408-caps { display: flex; flex-direction: column; }
  .ov408-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {word.map((c, i) => <g key={i}><rect className={"bx" + (i < 4 ? " hl k0" : i < 8 ? " hl k1" : " hl k2")} x={6 + i * 33} y="22" width="28" height="30" rx="4" /><text className="tx" x={20 + i * 33} y="42" style={{ fontSize: 11 }}>{c}</text></g>)}
        <text className="dm" x="190" y="90">abbreviation "i3n": i matches, 3 skips "ter", n matches</text>
        <text className="dm" x="190" y="110">example skip pattern, not a full word check</text>
      </svg>
      <div className="ov408-caps">
        <span className="ov408-cap">Letter i matches the first letter of the word</span>
        <span className="ov408-cap k1">Digit 3 skips the next three letters, which are t, e, r</span>
        <span className="ov408-cap k2">Letter n matches the next letter of the word: the abbreviation is valid</span>
      </div>
      <div className="ov408-goal">Goal: does an abbreviation match a word, with digit runs as skip counts?</div>
    </div>
  );
}
