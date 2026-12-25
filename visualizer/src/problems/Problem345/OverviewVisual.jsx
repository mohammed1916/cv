export default function OverviewVisual() {
  const s = ["l", "e", "e", "t", "c", "o", "d", "e"];
  const vowel = (c) => "aeiou".includes(c);
  return (
    <div className="ov345" role="img" aria-label="Move one pointer to the next vowel from the left and one to the previous vowel from the right; swap them and move both inward">
      <style>{`
.ov345 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov345 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov345 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov345 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov345 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov345 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov345 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov345-hl 6s infinite; }
.ov345 .k0 { animation-delay: 0s; } .ov345 .k1 { animation-delay: 2s; } .ov345 .k2 { animation-delay: 4s; }
.ov345 .mv { fill: var(--primary); animation: ov345-hl 6s infinite; opacity: 0.35; }
.ov345-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov345-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov345-cap 6s infinite; }
.ov345-cap.k1 { animation-delay: 2s; } .ov345-cap.k2 { animation-delay: 4s; }
.ov345-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov345-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov345-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov345 .hl, .ov345 .mv, .ov345-cap { animation: none; }
  .ov345 .hl, .ov345 .mv { opacity: 1; }
  .ov345-caps { display: flex; flex-direction: column; }
  .ov345-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {s.map((c, i) => <g key={i}><rect className={"bx" + (vowel(c) ? " hl k0" : "")} x={8 + i * 44} y="20" width="38" height="38" rx="6" /><text className="tx" x={27 + i * 44} y="45">{c}</text></g>)}
        <rect className="hl k1" x="8" y="14" width="38" height="50" rx="8" />
        <rect className="hl k2" x="316" y="14" width="38" height="50" rx="8" />
        <text className="dm" x="190" y="100">vowels swap: result "leotcede"</text>
      </svg>
      <div className="ov345-caps">
        <span className="ov345-cap">Left pointer finds the first vowel "e" (index 1); right pointer finds the last "e"</span>
        <span className="ov345-cap k1">Swap them, then move both pointers inward to the next vowels</span>
        <span className="ov345-cap k2">Each vowel pair is swapped in turn; consonants never move: "leotcede"</span>
      </div>
      <div className="ov345-goal">Goal: reverse only the vowels of a string in place</div>
    </div>
  );
}
