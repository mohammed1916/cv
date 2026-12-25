export default function OverviewVisual() {
  const words = ["abcd", "dcba"];
  return (
    <div className="ov336" role="img" aria-label="For each word, check if the rest is a palindrome and if the other word equals its reverse; a pair forms when the cut leaves a palindrome on the other side">
      <style>{`
.ov336 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 14px; color: var(--text); font-size: 13px; }
.ov336 svg { width: 100%; max-width: 520px; height: auto; overflow: visible; }
.ov336 .tx { fill: var(--text); font: 600 13px ui-monospace, monospace; text-anchor: middle; }
.ov336 .dm { fill: var(--text-dim); font: 11px system-ui, sans-serif; text-anchor: middle; }
.ov336 .bx { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.ov336 .ln { stroke: var(--text-dim); stroke-width: 1.5; fill: none; }
.ov336 .hl { fill: color-mix(in srgb, var(--primary) 35%, transparent); stroke: var(--primary); stroke-width: 2; opacity: 0.35; animation: ov336-hl 6s infinite; }
.ov336 .k0 { animation-delay: 0s; } .ov336 .k1 { animation-delay: 2s; } .ov336 .k2 { animation-delay: 4s; }
.ov336 .mv { fill: var(--primary); animation: ov336-hl 6s infinite; opacity: 0.35; }
.ov336-caps { display: grid; justify-items: center; min-height: 1.4em; }
.ov336-cap { grid-area: 1 / 1; opacity: 0; color: var(--text-dim); text-align: center; animation: ov336-cap 6s infinite; }
.ov336-cap.k1 { animation-delay: 2s; } .ov336-cap.k2 { animation-delay: 4s; }
.ov336-goal { color: var(--primary); font-weight: 600; text-align: center; }
@keyframes ov336-hl { 0% { opacity: 0.35; } 5%, 28% { opacity: 1; } 33%, 100% { opacity: 0.35; } }
@keyframes ov336-cap { 0% { opacity: 0; } 2%, 28% { opacity: 1; } 33%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ov336 .hl, .ov336 .mv, .ov336-cap { animation: none; }
  .ov336 .hl, .ov336 .mv { opacity: 1; }
  .ov336-caps { display: flex; flex-direction: column; }
  .ov336-cap { grid-area: auto; opacity: 1; }
}
`}</style>
      <svg viewBox="0 0 380 150">
        {words.map((w, i) => <g key={i}>{w.split("").map((c, j) => <rect key={j} className={"bx" + (i === 0 ? " hl k0" : " hl k1")} x={20 + i * 170 + j * 36} y={18 + i * 50} width="30" height="30" rx="5" />)}{w.split("").map((c, j) => <text key={"t" + j} className="tx" x={35 + i * 170 + j * 36} y={38 + i * 50}>{c}</text>)}</g>)}
        <text className="dm" x="190" y="136">"abcd" + "dcba" forms "abcddcba", a palindrome</text>
      </svg>
      <div className="ov336-caps">
        <span className="ov336-cap">Word 0 is abcd and word 1 is dcba, its exact reverse</span>
        <span className="ov336-cap k1">Concatenating abcd then dcba gives a palindrome: pair [0, 1]</span>
        <span className="ov336-cap k2">The mirrored order [1, 0] also works, so both pairs are in the answer</span>
      </div>
      <div className="ov336-goal">Goal: index pairs whose concatenation is a palindrome</div>
    </div>
  );
}
